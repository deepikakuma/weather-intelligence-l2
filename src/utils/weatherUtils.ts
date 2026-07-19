import { WeatherCodeDetails, PlanningRecommendation } from '../types';

/**
 * Maps standard WMO Weather Codes to user-friendly UI assets and labels
 */
export function getWeatherDetails(code: number): WeatherCodeDetails {
  switch (code) {
    case 0:
      return {
        label: 'Clear Sky',
        iconName: 'Sun',
        bgGradient: 'from-amber-400 via-orange-400 to-amber-500 text-white',
        description: 'Perfectly clear weather, excellent visibility and sunshine.',
      };
    case 1:
      return {
        label: 'Mainly Clear',
        iconName: 'SunDim',
        bgGradient: 'from-sky-400 via-amber-300 to-blue-400 text-white',
        description: 'Very few clouds, mostly bright and pleasant.',
      };
    case 2:
      return {
        label: 'Partly Cloudy',
        iconName: 'CloudSun',
        bgGradient: 'from-blue-400 via-sky-300 to-slate-400 text-white',
        description: 'Scattered clouds, comfortable light conditions.',
      };
    case 3:
      return {
        label: 'Overcast',
        iconName: 'Cloud',
        bgGradient: 'from-slate-400 to-slate-600 text-white',
        description: 'Fully covered skies. Dull and gloomy but dry.',
      };
    case 45:
    case 48:
      return {
        label: 'Foggy Conditions',
        iconName: 'CloudFog',
        bgGradient: 'from-gray-400 to-zinc-500 text-white',
        description: 'Dense fog or depositing rime fog. Severely restricted visibility.',
      };
    case 51:
    case 53:
    case 55:
      return {
        label: 'Drizzle',
        iconName: 'CloudDrizzle',
        bgGradient: 'from-indigo-300 to-slate-500 text-white',
        description: 'Continuous light misting rain. Damp pavement.',
      };
    case 56:
    case 57:
      return {
        label: 'Freezing Drizzle',
        iconName: 'CloudSnow',
        bgGradient: 'from-indigo-400 via-slate-500 to-cyan-500 text-white',
        description: 'Drizzle freezing instantly on contact. Extremely slick surfaces.',
      };
    case 61:
      return {
        label: 'Light Rain',
        iconName: 'CloudRain',
        bgGradient: 'from-blue-400 via-indigo-500 to-slate-600 text-white',
        description: 'Slight steady rain showers. Carry an umbrella.',
      };
    case 63:
      return {
        label: 'Moderate Rain',
        iconName: 'CloudRain',
        bgGradient: 'from-blue-500 via-indigo-600 to-slate-700 text-white',
        description: 'Steady rainfall. Outdoor ground operations might be affected.',
      };
    case 65:
      return {
        label: 'Heavy Rain',
        iconName: 'CloudRainWind',
        bgGradient: 'from-indigo-700 to-slate-900 text-white',
        description: 'Heavy pouring rain. Risk of localized flooding and transit delays.',
      };
    case 66:
    case 67:
      return {
        label: 'Freezing Rain',
        iconName: 'CloudSnow',
        bgGradient: 'from-sky-700 via-slate-600 to-indigo-950 text-white',
        description: 'Severe freezing rain. Major accumulation of ice on roads and power lines.',
      };
    case 71:
    case 73:
    case 75:
      return {
        label: 'Snowfall',
        iconName: 'Snowflake',
        bgGradient: 'from-sky-300 via-blue-400 to-indigo-600 text-white',
        description: 'Snow accumulation expected. High winter clothing demand.',
      };
    case 77:
      return {
        label: 'Snow Grains',
        iconName: 'Snowflake',
        bgGradient: 'from-slate-300 via-zinc-400 to-slate-500 text-white',
        description: 'Tiny ice particles. Minimal accumulation but icy roads.',
      };
    case 80:
    case 81:
    case 82:
      return {
        label: 'Rain Showers',
        iconName: 'CloudRainWind',
        bgGradient: 'from-sky-500 via-blue-600 to-gray-700 text-white',
        description: 'Sudden, heavy rainfall bursts with dry intervals.',
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        iconName: 'Snowflake',
        bgGradient: 'from-blue-300 via-sky-500 to-indigo-700 text-white',
        description: 'Intermittent heavy snow bursts with rapid visibility drop.',
      };
    case 95:
      return {
        label: 'Thunderstorms',
        iconName: 'CloudLightning',
        bgGradient: 'from-purple-700 via-slate-800 to-black text-white',
        description: 'Electrical storm. Lightning risk; stay indoors.',
      };
    case 96:
    case 99:
      return {
        label: 'Severe Thunderstorm & Hail',
        iconName: 'CloudLightning',
        bgGradient: 'from-purple-900 via-zinc-900 to-black text-white',
        description: 'Extreme storms with damaging hail. Potential property and crop damage.',
      };
    default:
      return {
        label: 'Unknown Weather',
        iconName: 'HelpCircle',
        bgGradient: 'from-zinc-500 to-zinc-700 text-white',
        description: 'Weather metrics are available, but description mapping is unassigned.',
      };
  }
}

/**
 * Generates actionable weather intelligence and planning recommendations for business operations
 * based on current weather details and daily forecast statistics
 */
export function generateRecommendations(
  currentCode: number,
  temp: number,
  windSpeed: number,
  dailyMaxTemp: number[],
  dailyPrecip: number[]
): PlanningRecommendation[] {
  const recommendations: PlanningRecommendation[] = [];
  
  // Calculate aggregate metrics for forecasting trends
  const avgMaxTemp = dailyMaxTemp.length ? dailyMaxTemp.reduce((a, b) => a + b, 0) / dailyMaxTemp.length : temp;
  const totalPrecip = dailyPrecip.length ? dailyPrecip.reduce((a, b) => a + b, 0) : 0;
  const isWetForecast = totalPrecip > 15; // Over 15mm expected this week

  // Category 1: Logistics & Transportation
  if (currentCode === 45 || currentCode === 48) {
    recommendations.push({
      category: 'Logistics',
      title: 'Dense Fog Visibility Mitigation',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Severely restricted road and air visibility. Re-route heavy shipping runs or extend shipment arrival windows. Mandate hazard lights for dispatch operators.',
    });
  } else if ([65, 66, 67, 75, 86, 95, 99].includes(currentCode)) {
    recommendations.push({
      category: 'Logistics',
      title: 'Supply Chain Delay Warnings',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Severe rain, snow, or electrical storms active. Anticipate immediate 2-4 hour delivery delays. Initiate storage backups and request drivers to pause operations during peak intensity.',
    });
  } else if ([51, 53, 55, 61, 63, 80, 81].includes(currentCode)) {
    recommendations.push({
      category: 'Logistics',
      title: 'Wet Road Safety Buffers',
      impact: 'Medium',
      impactColor: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
      text: 'Active precipitation. Extend delivery safety buffer times by 15-20%. Advise drivers on hydroplaning risks, particularly around freight terminals.',
    });
  } else {
    recommendations.push({
      category: 'Logistics',
      title: 'Optimal Logistics Conditions',
      impact: 'Low',
      impactColor: 'text-green-500 bg-green-50 dark:bg-green-950/20',
      text: 'Clear skies and normal winds. Excellent opportunity to accelerate long-haul routing and clear backlogged shipments from distribution centers.',
    });
  }

  // Category 2: Retail & Sales Demand
  if (temp > 30) {
    recommendations.push({
      category: 'Retail & Sales',
      title: 'High Heat Consumer Demand Shift',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Substantial boost in cold beverage, air conditioning units, and summer product categories. Ensure high retail shelves are restocked. Indoor malls and e-commerce should expect higher traffic than outdoor plazas.',
    });
  } else if (temp < 5) {
    recommendations.push({
      category: 'Retail & Sales',
      title: 'Winter Apparel & Heating Boost',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Low temperatures triggering major winter demand. Promote space heaters, heavy outerwear, and warm comforting food products. High margin items like hot beverages will experience peak volume.',
    });
  } else if (isWetForecast) {
    recommendations.push({
      category: 'Retail & Sales',
      title: 'Rainy Week E-commerce Optimization',
      impact: 'Medium',
      impactColor: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
      text: 'Persistent wet weather forecast. Foot traffic to brick-and-mortar storefronts will drop. Launch direct home-delivery incentives and adjust targeted ads to prioritize online store checkout.',
    });
  } else {
    recommendations.push({
      category: 'Retail & Sales',
      title: 'Normal Foot-Traffic Projections',
      impact: 'Low',
      impactColor: 'text-green-500 bg-green-50 dark:bg-green-950/20',
      text: 'Predictable and comfortable weather pattern. Maintain standard retail promotions and expect stable, baseline weekend foot-traffic to open-air storefronts.',
    });
  }

  // Category 3: Energy & Utilities Management
  if (temp > 28) {
    recommendations.push({
      category: 'Energy & Utilities',
      title: 'Grid Cooling Surge Planning',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'HVAC power demand will peak. Set facilities thermostats to an eco-friendly 24°C where safe to manage peak load charges. Review server room backup cooling units.',
    });
  } else if (temp < 0) {
    recommendations.push({
      category: 'Energy & Utilities',
      title: 'Heating System Peak Loads',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Sub-freezing temperatures. Heavy fuel and grid draw for central heating. Audit system pipes to prevent freezing bursts. Ensure thermal insulation is secure across warehouses.',
    });
  } else if (windSpeed > 25) {
    recommendations.push({
      category: 'Energy & Utilities',
      title: 'Wind Energy Generation Spike',
      impact: 'Medium',
      impactColor: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
      text: 'Wind speeds averaging above 25 km/h. Favorable yield for wind turbines. Ensure facility solar tracking arrays are locked in high-wind safety configurations to prevent physical stress.',
    });
  } else {
    recommendations.push({
      category: 'Energy & Utilities',
      title: 'Normal Utility Utilization',
      impact: 'Low',
      impactColor: 'text-green-500 bg-green-50 dark:bg-green-950/20',
      text: 'Stable temperature indices. Standard utility draws expected across all commercial sites. Good window for scheduled preventive electrical panel maintenance.',
    });
  }

  // Category 4: Marketing & Outdoor Activations
  if (currentCode === 0 || currentCode === 1) {
    recommendations.push({
      category: 'Marketing & Outdoor',
      title: 'Prime Outdoor Promo Window',
      impact: 'High',
      impactColor: 'text-green-500 bg-green-50 dark:bg-green-950/20',
      text: 'Clear blue skies. Highly profitable timing for experiential outdoor marketing, pop-up events, and billboard campaigns. Maximize street-level brand presence.',
    });
  } else if ([3, 45, 63, 65, 73, 75, 95, 99].includes(currentCode)) {
    recommendations.push({
      category: 'Marketing & Outdoor',
      title: 'Outdoor Activation Suspension',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Inclement weather makes outdoor brand activations or filming highly unfeasible. Transition marketing spends toward mobile push notifications and geolocated social media ads.',
    });
  } else {
    recommendations.push({
      category: 'Marketing & Outdoor',
      title: 'Standard Ad Campaigns',
      impact: 'Low',
      impactColor: 'text-green-500 bg-green-50 dark:bg-green-950/20',
      text: 'Cloudy or light drizzling conditions will keep crowds moderate. Perfect for low-key localized flyer distributions or digital displays around transit terminals.',
    });
  }

  // Category 5: General Operations
  if (currentCode >= 95) {
    recommendations.push({
      category: 'General Operations',
      title: 'Active Thunderstorm Safety Protocol',
      impact: 'High',
      impactColor: 'text-red-500 bg-red-50 dark:bg-red-950/20',
      text: 'Severe lightning active in the region. Disconnect non-surge protected physical servers. Instruct staff to cease handling external metal equipment or electrical gear.',
    });
  } else if (windSpeed > 35) {
    recommendations.push({
      category: 'General Operations',
      title: 'High-Wind Structural Mitigation',
      impact: 'Medium',
      impactColor: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
      text: 'Strong wind gusts over 35 km/h. Secure loose scaffolding, external banner signage, and empty waste units in construction zones or loading bays.',
    });
  } else {
    recommendations.push({
      category: 'General Operations',
      title: 'Standard Facility Operations',
      impact: 'Low',
      impactColor: 'text-green-500 bg-green-50 dark:bg-green-950/20',
      text: 'Operational metrics are well within safe thresholds. Proceed with normal corporate facility schedules and yard upkeep.',
    });
  }

  return recommendations;
}
