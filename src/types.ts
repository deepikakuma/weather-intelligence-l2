export interface GeocodeLocation {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export interface GeocodeResponse {
  results?: GeocodeLocation[];
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  time: string;
  is_day?: number;
}

export interface DailyForecastData {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
  precipitation_sum: number[];
}

export interface DailyUnits {
  temperature_2m_max: string;
  temperature_2m_min: string;
  precipitation_sum: string;
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather: CurrentWeather;
  daily_units: DailyUnits;
  daily: DailyForecastData;
}

export interface WeatherCodeDetails {
  label: string;
  iconName: string; // Used to look up Lucide icons dynamically
  bgGradient: string; // Tailwind gradient classes for styling
  description: string;
}

export interface PlanningRecommendation {
  category: 'Logistics' | 'Retail & Sales' | 'Energy & Utilities' | 'Marketing & Outdoor' | 'General Operations';
  title: string;
  impact: 'High' | 'Medium' | 'Low';
  impactColor: string; // Tailwind class
  text: string;
}
