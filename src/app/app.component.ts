import { Component } from '@angular/core';
import { BatteryComponent } from '../components/battery/battery.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BatteryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Day1Demo';
}
