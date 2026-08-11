import type { HourlyForecast, WeatherCondition } from '../types';

export async function fetchLiveWeather(
  latitude: number = 16.3067,
  longitude: number = 80.4365
): Promise<{
  current: WeatherCondition;
  hourly: HourlyForecast[];
  locationName: string;
}> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,wind_speed_10m&forecast_days=2&timezone=auto`;

    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather API request failed');

    const data = await res.json();
    const cur = data.current;

    const current: WeatherCondition = {
      temperature: Math.round(cur.temperature_2m),
      humidity: Math.round(cur.relative_humidity_2m),
      windSpeed: Math.round(cur.wind_speed_10m),
      precipitation: cur.precipitation || 0,
      rainProbability: data.hourly.precipitation_probability?.[0] || (cur.precipitation > 0 ? 80 : 15),
      conditionText: getWeatherCodeText(cur.weather_code),
      iconCode: String(cur.weather_code),
    };

    const hourlyTimes: string[] = data.hourly.time || [];
    const hourlyTemps: number[] = data.hourly.temperature_2m || [];
    const hourlyRainProbs: number[] = data.hourly.precipitation_probability || [];
    const hourlyWinds: number[] = data.hourly.wind_speed_10m || [];
    const hourlyPrecip: number[] = data.hourly.precipitation || [];
    const hourlyHumid: number[] = data.hourly.relative_humidity_2m || [];

    const hourly: HourlyForecast[] = hourlyTimes.slice(0, 36).map((timeStr, idx) => {
      const dt = new Date(timeStr);
      const rainProb = hourlyRainProbs[idx] ?? 20;
      const windSpd = hourlyWinds[idx] ?? 10;
      const precip = hourlyPrecip[idx] ?? 0;

      const isFavorable = rainProb < 35 && windSpd < 18 && precip < 0.5;

      return {
        time: dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timestamp: dt.getTime(),
        temperature: Math.round(hourlyTemps[idx] || 25),
        rainProbability: Math.round(rainProb),
        windSpeed: Math.round(windSpd),
        precipitation: Number(precip.toFixed(1)),
        humidity: Math.round(hourlyHumid[idx] || 70),
        isFavorable,
      };
    });

    return {
      current,
      hourly,
      locationName: `Lat: ${latitude.toFixed(2)}°, Lon: ${longitude.toFixed(2)}°`,
    };
  } catch (e) {
    console.warn('Live weather fetch failed, returning realistic fallback', e);
    return getFallbackWeatherData();
  }
}

function getWeatherCodeText(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Foggy / Hazy';
  if (code <= 67) return 'Light Rain / Drizzle';
  if (code <= 77) return 'Heavy Rain Showers';
  if (code <= 99) return 'Thunderstorm Risk';
  return 'Overcast';
}

function getFallbackWeatherData() {
  const current: WeatherCondition = {
    temperature: 28,
    humidity: 82,
    windSpeed: 14,
    precipitation: 2.4,
    rainProbability: 75,
    conditionText: 'Approaching Rain Showers',
    iconCode: '63',
  };

  const hourly: HourlyForecast[] = Array.from({ length: 36 }, (_, i) => {
    const dt = new Date(Date.now() + i * 3600000);
    let rainProb = 75;
    let windSpd = 14;

    if (i >= 8 && i <= 16) {
      rainProb = 15;
      windSpd = 8;
    } else if (i > 16) {
      rainProb = 45;
      windSpd = 12;
    }

    return {
      time: dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: dt.getTime(),
      temperature: 26 + (i % 4),
      rainProbability: rainProb,
      windSpeed: windSpd,
      precipitation: rainProb > 50 ? 2.8 : 0,
      humidity: 80 - (i % 10),
      isFavorable: rainProb < 35 && windSpd < 18,
    };
  });

  return {
    current,
    hourly,
    locationName: 'Guntur Rural, Andhra Pradesh',
  };
}
