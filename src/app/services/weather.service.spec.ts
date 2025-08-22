import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { WeatherService } from './weather.service';

describe('WeatherService', () => {
  let service: WeatherService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [WeatherService]
    });

    service = TestBed.inject(WeatherService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch weather data for a city', () => {
    const mockResponse = {
      list: [
        {
          dt_txt: '2025-08-22 12:00:00',
          main: { temp: 25 },
          wind: { speed: 4 },
          weather: [{ description: 'Sunny', icon: '01d' }]
        }
      ]
    };

    service.getWeather('London').subscribe((data) => {
      expect(data).toEqual(mockResponse);
      expect(data.list[0].main.temp).toBe(25);
    });

    const req = httpMock.expectOne((r) => r.url.includes('London'));
    expect(req.request.method).toBe('GET');

    // Send fake API response
    req.flush(mockResponse);
  });
});
