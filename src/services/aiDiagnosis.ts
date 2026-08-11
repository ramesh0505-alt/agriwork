import type { CropDiagnosis } from '../types';

export async function analyzeCropImage(
  imageSrc: string,
  cropContextName?: string
): Promise<CropDiagnosis> {
  await new Promise(r => setTimeout(r, 1400));

  const normalizedCrop = (cropContextName || '').toLowerCase();

  if (normalizedCrop.includes('apple') || imageSrc.includes('apple')) {
    return {
      crop: 'Apple (Malus domestica)',
      disease: 'Apple Scab (Venturia inaequalis)',
      confidence: 0.94,
      severity: 'moderate',
      symptoms: [
        {
          id: 'sym-1',
          name: 'Olive-Green Leaf Spots',
          location: 'Adaxial Leaf Surface',
          description: 'Velvety olive-brown lesions with distinct feathery borders.',
          xPercentage: 42,
          yPercentage: 38,
        },
        {
          id: 'sym-2',
          name: 'Leaf Chlorosis & Curling',
          location: 'Leaf Margin',
          description: 'Yellowing surrounding necrotic lesions causing slight distortion.',
          xPercentage: 68,
          yPercentage: 55,
        }
      ],
      risk_factors: [
        'Prolonged leaf wetness (>9 hours)',
        'Spring temperatures between 15°C - 24°C',
        'Overcrowded canopy limiting airflow'
      ],
      recommended_actions: [
        'Consider an appropriate locally approved bio-fungicide according to product label guidelines.',
        'Rake and clear fallen infected leaves to decrease spore inoculum.',
        'Prune inner canopy branches to improve airflow and sunlight drying.'
      ],
      monitoring_steps: [
        'Check young unfolding terminal leaves twice weekly for fresh lesion development.',
        'Monitor weather forecasts for continuous rain events exceeding 6 hours.'
      ],
      explanation: 'Scab lesions identified on mature leaf tissue. Fungal spore release is heavily driven by rain events and canopy moisture retention. Immediate canopy management recommended.',
      treatmentCategory: 'Locally Approved Contact Fungicide / Bio-Control',
      safePrecaution: 'Calibrate sprayer nozzles to avoid drift. Do not spray during peak pollinator activity hours.'
    };
  }

  if (normalizedCrop.includes('cotton') || imageSrc.includes('cotton')) {
    return {
      crop: 'Cotton (Gossypium hirsutum)',
      disease: 'Bacterial Blight / Angular Leaf Spot',
      confidence: 0.91,
      severity: 'high',
      symptoms: [
        {
          id: 'sym-1',
          name: 'Angular Water-Soaked Lesions',
          location: 'Interveinal Leaf Tissue',
          description: 'Dark green to brownish angular spots bounded by leaf veins.',
          xPercentage: 35,
          yPercentage: 45,
        },
        {
          id: 'sym-2',
          name: 'Vein Blight Reddening',
          location: 'Primary Leaf Veins',
          description: 'Dark brown necroses spreading along primary structural veins.',
          xPercentage: 60,
          yPercentage: 30,
        }
      ],
      risk_factors: [
        'Wind-blown rain spreading bacterial inoculum',
        'Warm humid night conditions (>25°C)',
        'High nitrogen fertilizer excess'
      ],
      recommended_actions: [
        'Consult local agricultural extension board for approved bactericide application.',
        'Avoid field cultivation operations when plants are wet to prevent mechanical spread.',
        'Ensure balanced Potassium supplementation to bolster cell wall resistance.'
      ],
      monitoring_steps: [
        'Inspect leaf undersides for sticky bacterial ooze during early morning hours.',
        'Track boll infection progression on lower crop branches.'
      ],
      explanation: 'Angular lesions bounded by veins confirm Bacterial Blight. Rapid spread occurs via splash irrigation or wind-driven rainfall. Avoid field movement while canopy is wet.',
      treatmentCategory: 'Approved Agricultural Bactericide / Bio-Control',
      safePrecaution: 'Consult manufacturer product labels for pre-harvest intervals and application safety.'
    };
  }

  return {
    crop: 'Tomato (Solanum lycopersicum)',
    disease: 'Early Blight (Alternaria solani)',
    confidence: 0.93,
    severity: 'moderate',
    symptoms: [
      {
        id: 'sym-1',
        name: 'Concentric Target Rings',
        location: 'Lower Mature Foliage',
        description: 'Dark brown to black lesions featuring characteristic concentric target-board rings.',
        xPercentage: 48,
        yPercentage: 40,
      },
      {
        id: 'sym-2',
        name: 'Chlorotic Halo Yellowing',
        location: 'Surrounding Lesion Perimeter',
        description: 'Bright yellow chlorotic halo expanding around central necrotic tissue.',
        xPercentage: 30,
        yPercentage: 62,
      },
      {
        id: 'sym-3',
        name: 'Stem Lesion Speckling',
        location: 'Petiole Base',
        description: 'Sunken dark elongated spots at petiole junction.',
        xPercentage: 72,
        yPercentage: 25,
      }
    ],
    risk_factors: [
      'Frequent leaf wetness from rain or overhead sprinkler irrigation',
      'Temperatures ranging between 24°C - 29°C',
      'Nutrient stress in heavy fruiting stage'
    ],
    recommended_actions: [
      'Prune off heavily spotted lower leaves to interrupt ground spore splash.',
      'Consider an appropriate locally approved protective fungicide according to product label guidelines.',
      'Switch from overhead watering to drip irrigation to keep foliage dry.'
    ],
    monitoring_steps: [
      'Inspect middle canopy foliage every 3 days for upward lesion progression.',
      'Check stem junctions and fruit calyxes for dark sunken rot spots.'
    ],
    explanation: 'Distinct concentric rings and chlorotic halos indicate Early Blight fungal pathogen. The infection is currently concentrated on lower mature foliage. Early intervention will prevent spread to developing fruit.',
    treatmentCategory: 'Locally Approved Protective Foliar Treatment',
    safePrecaution: 'Use approved PPE (mask, goggles, gloves). Consult local agricultural guidance for application limits.'
  };
}
