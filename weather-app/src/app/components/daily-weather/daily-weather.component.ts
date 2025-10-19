import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DailyWeather } from '../../models/weather.model';

@Component({
  selector: 'app-daily-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './daily-weather.component.html',
  styleUrls: ['./daily-weather.component.scss']
})
export class DailyWeatherComponent {
  @Input() dailyData: DailyWeather[] = [];
  
  expandedDay: string | null = null;

  toggleDayExpansion(date: string) {
    this.expandedDay = this.expandedDay === date ? null : date;
  }

  scrollToTop() {
    const container = document.querySelector('.daily-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  scrollToBottom() {
    const container = document.querySelector('.daily-container');
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }
}
