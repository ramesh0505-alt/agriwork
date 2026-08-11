import type { CropDiagnosis, DecisionResult, HourlyForecast, WeatherCondition, ActionWindow, ActionStatus } from '../types';

export function computeDecisionAndActionWindow(
  diagnosis: CropDiagnosis,
  currentWeather: WeatherCondition,
  hourlyForecast: HourlyForecast[]
): DecisionResult {
  // 1. Calculate Base Field Risk Score (0-100)
  let riskScore = 40;

  switch (diagnosis.severity) {
    case 'severe': riskScore += 35; break;
    case 'high': riskScore += 25; break;
    case 'moderate': riskScore += 15; break;
    case 'low': riskScore += 5; break;
  }

  riskScore = Math.round(riskScore * (0.85 + diagnosis.confidence * 0.15));

  if (currentWeather.humidity > 75) riskScore += 12;
  if (currentWeather.rainProbability > 60) riskScore += 10;
  if (currentWeather.temperature >= 24 && currentWeather.temperature <= 32) riskScore += 8;

  riskScore = Math.min(100, Math.max(10, riskScore));

  // 2. Evaluate Current Weather Sprayability
  const isRainingNowOrSoon = currentWeather.rainProbability > 45 || currentWeather.precipitation > 0.5;
  const isHighWindNow = currentWeather.windSpeed > 20;

  let status: ActionStatus = 'ACT';
  let primaryReason = '';
  const weatherFactors: DecisionResult['weatherFactors'] = [];

  if (isRainingNowOrSoon) {
    status = 'WAIT';
    primaryReason = `High rain probability (${currentWeather.rainProbability}%) will wash away foliar sprays and reduce treatment efficacy.`;
    weatherFactors.push({
      factor: 'Rain & Moisture',
      impact: 'negative',
      details: `${currentWeather.rainProbability}% rain chance in current window. Severe wash-off risk.`,
    });
  } else if (isHighWindNow) {
    status = 'WAIT';
    primaryReason = `High wind speed (${currentWeather.windSpeed} km/h) creates high spray drift risk, causing chemical wastage and off-target hazard.`;
    weatherFactors.push({
      factor: 'Wind Speed',
      impact: 'negative',
      details: `${currentWeather.windSpeed} km/h wind velocity exceeds safe 18 km/h limit.`,
    });
  } else {
    if (diagnosis.confidence < 0.65) {
      status = 'MONITOR';
      primaryReason = `Low AI diagnostic confidence (${Math.round(diagnosis.confidence * 100)}%). Inspect symptoms closely or retake photo before applying treatment.`;
      weatherFactors.push({
        factor: 'Diagnostic Uncertainty',
        impact: 'neutral',
        details: 'Visual symptoms ambiguous. Monitor field progression for 24 hours.',
      });
    } else if (diagnosis.severity === 'low') {
      status = 'MONITOR';
      primaryReason = `Disease severity is low. Regular field monitoring is recommended before applying chemical intervention.`;
      weatherFactors.push({
        factor: 'Low Pathogen Load',
        impact: 'positive',
        details: 'Early detection stage. Pruning & organic measures sufficient.',
      });
    } else {
      status = 'ACT';
      primaryReason = `Weather conditions are currently dry (${currentWeather.rainProbability}% rain chance) and calm (${currentWeather.windSpeed} km/h wind). Immediate action advised to halt ${diagnosis.disease}.`;
      weatherFactors.push({
        factor: 'Clear Weather Window',
        impact: 'positive',
        details: `Dry leaves and low wind allow max absorption of treatment.`,
      });
    }
  }

  if (currentWeather.humidity > 70) {
    weatherFactors.push({
      factor: 'High Relative Humidity',
      impact: 'negative',
      details: `${currentWeather.humidity}% humidity favours rapid spore germination.`,
    });
  }

  // 3. Search for Favorable Future Action Window
  let recommendedWindow: ActionWindow | null = null;

  if (status === 'WAIT' || status === 'MONITOR') {
    let bestStartIndex = -1;
    let bestWindowLength = 0;

    for (let i = 0; i < hourlyForecast.length; i++) {
      if (hourlyForecast[i].isFavorable) {
        let length = 0;
        while (i + length < hourlyForecast.length && hourlyForecast[i + length].isFavorable) {
          length++;
        }
        if (length > bestWindowLength) {
          bestWindowLength = length;
          bestStartIndex = i;
        }
        i += length;
      }
    }

    if (bestStartIndex !== -1 && bestWindowLength >= 2) {
      const startObj = hourlyForecast[bestStartIndex];
      const endObj = hourlyForecast[bestStartIndex + bestWindowLength - 1];
      const startHoursDiff = Math.max(1, Math.round((startObj.timestamp - Date.now()) / 3600000));

      recommendedWindow = {
        start: startObj.time,
        end: endObj.time,
        durationHours: bestWindowLength,
        reason: `Forecast shows a ${bestWindowLength}-hour clear window with low rain chance (<30%) and calm wind (<15 km/h).`,
        confidence: 0.88,
      };

      if (status === 'WAIT' && !primaryReason.includes('Recommended window')) {
        primaryReason += ` Favorable action window opens in ~${startHoursDiff} hours (${startObj.time}).`;
      }
    } else {
      recommendedWindow = null;
      if (status === 'WAIT') {
        primaryReason += ` No favorable clear weather window identified in the upcoming 36-hour forecast. Continuous monitoring recommended.`;
      }
    }
  } else {
    recommendedWindow = {
      start: 'Immediate (Next 3 Hours)',
      end: 'Today 05:00 PM',
      durationHours: 4,
      reason: 'Current weather window offers optimal treatment absorption before evening humidity spikes.',
      confidence: 0.94,
    };
  }

  // 4. Simulate Act Now vs Wait 24h Impact
  const actNowImpact = {
    washoutRisk: isRainingNowOrSoon ? ('High' as const) : ('Low' as const),
    sprayEfficacy: isRainingNowOrSoon ? ('Poor' as const) : isHighWindNow ? ('Reduced' as const) : ('Optimal' as const),
    driftDanger: isHighWindNow ? ('High' as const) : ('Low' as const),
  };

  const wait24hImpact = {
    diseaseSpreadRisk: diagnosis.severity === 'severe' || diagnosis.severity === 'high' ? ('High' as const) : ('Elevated' as const),
    sprayEfficacy: 'Optimal' as const,
    weatherMatch: status === 'WAIT' ? ('Favorable' as const) : ('Unfavorable' as const),
  };

  return {
    status,
    riskScore,
    recommendedWindow,
    primaryReason,
    weatherFactors,
    actNowImpact,
    wait24hImpact,
  };
}
