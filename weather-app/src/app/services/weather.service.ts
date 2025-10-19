import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { WeatherData, HourlyWeather, DailyWeather } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'YOUR_API_KEY'; // Remplacez par votre clé API
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient) {}

  // Méthode pour récupérer les vraies données météo (nécessite une clé API)
  getWeatherData(city: string): Observable<any> {
    const url = `${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=metric&lang=fr`;
    return this.http.get(url);
  }

  // Méthode avec des données mockées pour l'exemple
  async getMockWeatherData(): Promise<WeatherData> {
    // Simulation d'un délai de chargement
    await new Promise(resolve => setTimeout(resolve, 1000));

    const hourlyData: HourlyWeather[] = [
      { time: '00:00', temperature: 12, description: 'Nuageux', icon: '☁️', humidity: 75, windSpeed: 8 },
      { time: '03:00', temperature: 10, description: 'Pluie légère', icon: '🌧️', humidity: 85, windSpeed: 12 },
      { time: '06:00', temperature: 8, description: 'Brouillard', icon: '🌫️', humidity: 90, windSpeed: 5 },
      { time: '09:00', temperature: 15, description: 'Partiellement nuageux', icon: '⛅', humidity: 65, windSpeed: 10 },
      { time: '12:00', temperature: 22, description: 'Ensoleillé', icon: '☀️', humidity: 45, windSpeed: 8 },
      { time: '15:00', temperature: 25, description: 'Ensoleillé', icon: '☀️', humidity: 40, windSpeed: 6 },
      { time: '18:00', temperature: 20, description: 'Partiellement nuageux', icon: '⛅', humidity: 55, windSpeed: 9 },
      { time: '21:00', temperature: 16, description: 'Nuageux', icon: '☁️', humidity: 70, windSpeed: 7 }
    ];

    const dailyData: DailyWeather[] = [
      {
        date: '2024-01-15',
        day: 'Aujourd\'hui',
        maxTemp: 25,
        minTemp: 8,
        description: 'Ensoleillé',
        icon: '☀️',
        humidity: 50,
        windSpeed: 8,
        hourly: hourlyData
      },
      {
        date: '2024-01-16',
        day: 'Demain',
        maxTemp: 18,
        minTemp: 6,
        description: 'Pluvieux',
        icon: '🌧️',
        humidity: 80,
        windSpeed: 15,
        hourly: this.generateHourlyData(18, 6, 'Pluvieux', '🌧️')
      },
      {
        date: '2024-01-17',
        day: 'Mercredi',
        maxTemp: 20,
        minTemp: 9,
        description: 'Partiellement nuageux',
        icon: '⛅',
        humidity: 60,
        windSpeed: 10,
        hourly: this.generateHourlyData(20, 9, 'Partiellement nuageux', '⛅')
      },
      {
        date: '2024-01-18',
        day: 'Jeudi',
        maxTemp: 23,
        minTemp: 11,
        description: 'Ensoleillé',
        icon: '☀️',
        humidity: 45,
        windSpeed: 7,
        hourly: this.generateHourlyData(23, 11, 'Ensoleillé', '☀️')
      },
      {
        date: '2024-01-19',
        day: 'Vendredi',
        maxTemp: 19,
        minTemp: 7,
        description: 'Nuageux',
        icon: '☁️',
        humidity: 70,
        windSpeed: 12,
        hourly: this.generateHourlyData(19, 7, 'Nuageux', '☁️')
      }
    ];

    return {
      current: {
        temperature: 22,
        description: 'Ensoleillé',
        humidity: 45,
        windSpeed: 8,
        icon: '☀️'
      },
      hourly: hourlyData,
      daily: dailyData
    };
  }

  private generateHourlyData(maxTemp: number, minTemp: number, description: string, icon: string): HourlyWeather[] {
    const hours = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];
    return hours.map(time => ({
      time,
      temperature: Math.round(minTemp + (maxTemp - minTemp) * Math.random()),
      description,
      icon,
      humidity: Math.round(40 + Math.random() * 40),
      windSpeed: Math.round(5 + Math.random() * 15)
    }));
  }
}
