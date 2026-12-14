import { Component, effect, inject } from "@angular/core";
import { BatteryService } from "../services/battery.service";

@Component({
  selector: "app-root",
  standalone: true,
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  title = "AngularWorkshopDay1";
  private batteryService = inject(BatteryService);

  // Subscribe to batteries signal as readonly getter
  public batteries = this.batteryService.batteries;

  // Example effect to log battery updates (optional)
  constructor() {
    effect(() => {
      console.log("Batteries updated:", this.batteries());
    });
  }
}
