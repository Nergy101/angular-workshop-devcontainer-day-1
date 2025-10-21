import { CommonModule } from '@angular/common';
import { Component, model, output, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle,
} from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-battery',
  imports: [
    CommonModule,
    MatButton,
    MatIconModule,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardTitle,
    MatCardActions,
    MatCardModule
  ],
  templateUrl: './battery.component.html',
  styleUrl: './battery.component.scss',
})
export class BatteryComponent {
  fontSizeStyle = { 'font-size': '100px' };

  batteryName = model.required<string>();
  batteryLevel = model<number>(100);

  newBatteryLevel = output<number>();

  resetBatteryLevel() {
    this.batteryLevel.set(100);
    this.newBatteryLevel.emit(this.batteryLevel());
  }

  updateBatteryLevel(amount: number) {
    this.batteryLevel.update((current) => current + amount);
    this.newBatteryLevel.emit(this.batteryLevel());
  }
}
