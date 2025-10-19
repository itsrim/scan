import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HourlyWeather } from '../../models/weather.model';

@Component({
  selector: 'app-hourly-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hourly-weather.component.html',
  styleUrls: ['./hourly-weather.component.scss']
})
export class HourlyWeatherComponent {
  @Input() hourlyData: HourlyWeather[] = [];

  scrollToStart() {
    const container = document.querySelector('.hourly-container');
    if (container) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }

  scrollToEnd() {
    const container = document.querySelector('.hourly-container');
    if (container) {
      container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
    }
  }
}
