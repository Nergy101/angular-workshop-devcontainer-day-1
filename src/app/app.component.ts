import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BatteryComponent } from '../components/battery/battery.component';
import { BatteriesService } from '../services/batteries.service';
import { Battery } from '../services/battery.model';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    BatteryComponent,
    MatButtonModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  batteriesService = inject(BatteriesService);
  batteries = this.batteriesService.batteries;

  addBattery() {
    this.batteriesService.addBattery({ name: 'New Battery', level: 100 });
  }

  onNewBatteryLevel(battery: Battery, level: number) {
    this.batteriesService.updateBattery(battery.id, {
      level,
      levels: [...battery.levels, level],
    });
  }
}
