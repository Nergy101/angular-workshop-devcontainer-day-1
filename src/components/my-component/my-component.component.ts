import { Component } from '@angular/core';
import { BatteriesService } from '../../services/batteries.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-component',
  imports: [DatePipe],
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.scss',
})
export class MyComponentComponent {
  constructor(private batteriesService: BatteriesService) {}

  batteryLevel = 100;
  today = new Date();

  addBattery() {
    this.batteriesService.addBattery({ name: 'Battery 1', level: 100 });
  }
}
