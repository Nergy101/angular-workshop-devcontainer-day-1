import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-battery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './battery.component.html',
  styleUrl: './battery.component.scss'
})
export class BatteryComponent {

  batteryLevel = signal(100);

  resetBatteryLevel() {
    this.batteryLevel.set(100);
  }

  updateBatteryLevel(amount: number) {
    this.batteryLevel.update(current => current + amount);
  }

  fontSizeStyle = {'font-size': '100px'}

}
