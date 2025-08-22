import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface WeatherForecast {
  date: string;
  tempC: number;
  wind: number;
  description: string;
  icon: string;
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  apiUrl:string=environment.openWeatherBaseUrl+'/forecast'
  constructor(private http: HttpClient) {}

getWeather(city: string): Observable<any> {
    return this.http.get(`${this.apiUrl}?q=${city}&units=metric&appid=${environment.openWeatherKey}`);
  }
}
