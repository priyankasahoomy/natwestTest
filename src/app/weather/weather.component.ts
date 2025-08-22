import { Component } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { MatSelectModule } from '@angular/material/select'; 
import { MatCardModule } from '@angular/material/card'; 
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, DatePipe,MatSelectModule, MatCardModule, MatButtonModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.scss'
})
export class WeatherComponent {
  cities = ['Birmingham', 'London', 'Cardiff'];
  selectedCity: string = '';
  weatherData: any;

    dailyWeather: any[] = []; 

  constructor(private weatherService: WeatherService) { }

getWeather() {
  if (this.selectedCity) {
    this.weatherService.getWeather(this.selectedCity).subscribe(data => {
      this.weatherData = data;
      console.log(this.weatherData)
      this.prepareDailyWeather();
    });
  }
}

prepareDailyWeather() {
    // Group the weather data by date
    const groupedData: { [key: string]: any[] } = {};
    this.weatherData.list.forEach((item: any) => {
      const date = item.dt_txt.split(' ')[0]; // Get the date part
      if (!groupedData[date]) {
        groupedData[date] = [];
      }
      groupedData[date].push(item);
    });
    console.log(groupedData)
    // Get the first 5 days of weather data
    this.dailyWeather = Object.keys(groupedData).slice(0, 5).map(date => ({
      date,
      data: groupedData[date]
    }));

    console.log(this.dailyWeather)
  }
}
