import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from './services/weather.service';
import { WeatherData } from './models/weather.model';
import { HourlyWeatherComponent } from './components/hourly-weather/hourly-weather.component';
import { DailyWeatherComponent } from './components/daily-weather/daily-weather.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HourlyWeatherComponent, DailyWeatherComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Weather App';
  weatherData: WeatherData | null = null;
  loading = true;
  error: string | null = null;

  constructor(private weatherService: WeatherService) {
    this.loadWeatherData();
  }

  async loadWeatherData() {
    try {
      this.loading = true;
      this.error = null;
      // Utilisation de données mockées pour l'exemple
      this.weatherData = await this.weatherService.getMockWeatherData();
    } catch (err) {
      this.error = 'Erreur lors du chargement des données météo';
      console.error(err);
    } finally {
      this.loading = false;
    }
  }
}
