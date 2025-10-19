export interface WeatherCondition {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface HourlyWeather {
  time: string;
  temperature: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface DailyWeather {
  date: string;
  day: string;
  maxTemp: number;
  minTemp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  hourly: HourlyWeather[];
}

export interface WeatherData {
  current: WeatherCondition;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
}
