import { Injectable, signal, Signal, computed } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class BatteryService {
  private batteriesSignal = signal<Battery[]>([
    { name: "Battery 1", level: 80, charging: false },
    { name: "Battery 2", level: 60, charging: true },
    { name: "Battery 3", level: 40, charging: false },
  ]);

  // Expose a readonly signal for all batteries
  batteries: Signal<Battery[]> = this.batteriesSignal.asReadonly();

  // Expose a computed signal for a specific battery by name
  battery = (name: string) =>
    computed(() => this.batteriesSignal().find((b) => b.name === name));

  // Method to replace the entire batteries state
  setBatteries(next: Battery[]): void {
    this.batteriesSignal.set(next);
  }

  // Method to update an individual battery's properties
  updateBattery(name: string, changes: Partial<Battery>): void {
    this.batteriesSignal.update((batteries) =>
      batteries.map((b) => (b.name === name ? { ...b, ...changes } : b)),
    );
  }
}

export interface Battery {
  name: string;
  level: number;
  charging: boolean;
}
