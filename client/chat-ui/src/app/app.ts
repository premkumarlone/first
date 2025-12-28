import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataService } from '../data';
import  { JsonPipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('chat-ui');
  data: any;
  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getWeatherForecast().subscribe({
      next: (data) => {
        this.data = data
        console.log('Weather Forecast Data:', data);
      },
      error: (error) => {
        console.error('Error fetching weather forecast:', error);
      }
    });
  }
}
