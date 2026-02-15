import { VehicleType } from '../types';

// Abstract base class for all vehicles
export abstract class Vehicle {
    constructor(
        public vehicleNumber: string,
        public vehicleTypeNumber: number
    ) {}

    get vehicleType(): VehicleType {
        return this.vehicleTypeNumber.toString();
    }

    abstract getParkingCharge(hours: number): number;
}

// Generic vehicle implementation that supports any number of wheels
export class GenericVehicle extends Vehicle {
    constructor(vehicleNumber: string, wheelCount: number) {
        super(vehicleNumber, wheelCount);
    }

    getParkingCharge(hours: number): number {
        // Base rate: ₹10 per hour for 2-wheelers
        // Additional ₹5 per hour for each additional wheel
        const baseRate = 10;
        const additionalRate = (this.vehicleTypeNumber - 2) * 5;
        const hourlyRate = baseRate + additionalRate;
        
        return Math.max(0, hourlyRate * hours);
    }
}
