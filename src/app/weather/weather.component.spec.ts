import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherComponent } from './weather.component';
import { WeatherService } from '../services/weather.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Angular Material imports
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

describe('WeatherComponent', () => {
  let component: WeatherComponent;
  let fixture: ComponentFixture<WeatherComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        FormsModule,
        BrowserAnimationsModule,
        MatSelectModule,
        MatCardModule,
        MatButtonModule,
        WeatherComponent 
      ],
      providers: [WeatherService]
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch weather when a city is selected', () => {
    const mockResponse = {
      list: [
        {
          dt_txt: '2025-08-22 12:00:00',
          main: { temp: 20 },
          wind: { speed: 3 },
          weather: [{ description: 'Cloudy', icon: '02d' }]
        }
      ]
    };

    component.selectedCity = 'London';
    component.getWeather();

    const req = httpMock.expectOne((r) => r.url.includes('London'));
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(component.weatherData).toEqual(mockResponse);

    fixture.detectChanges(); // update UI

    const cardTitle = fixture.debugElement.query(By.css('mat-card-title')).nativeElement;
    expect(cardTitle.textContent.trim().length).toBeGreaterThan(0);

  });

  it('should group weather data by date', () => {
  const mockResponse = {
    list: [
      { dt_txt: '2025-08-22 12:00:00', main: {}, wind: {}, weather: [{}] },
      { dt_txt: '2025-08-22 15:00:00', main: {}, wind: {}, weather: [{}] },
      { dt_txt: '2025-08-23 12:00:00', main: {}, wind: {}, weather: [{}] },
    ]
  };
  
  component.weatherData = mockResponse;
  component.prepareDailyWeather();
  
  expect(component.dailyWeather.length).toBe(2); // 2 days
  expect(component.dailyWeather[0].date).toBe('2025-08-22');
  expect(component.dailyWeather[1].date).toBe('2025-08-23');
});


});
