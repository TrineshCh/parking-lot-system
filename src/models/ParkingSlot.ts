import { SlotType } from '../types';
import { Vehicle } from './Vehicle';

// Individual parking slot
export class ParkingSlot {
    constructor(
        public slotId: string,
        public slotType: SlotType
    ) {}

    private _isOccupied: boolean = false;
    private _vehicle: Vehicle | null = null;

    get isOccupied(): boolean {
        return this._isOccupied;
    }

    get vehicle(): Vehicle | null {
        return this._vehicle;
    }

    parkVehicle(vehicle: Vehicle): void {
        if (this._isOccupied) {
            throw new Error(`Slot ${this.slotId} is already occupied`);
        }
        this._isOccupied = true;
        this._vehicle = vehicle;
    }

    unparkVehicle(): Vehicle {
        if (!this._isOccupied || !this._vehicle) {
            throw new Error(`Slot ${this.slotId} is not occupied`);
        }
        this._isOccupied = false;
        const vehicle = this._vehicle;
        this._vehicle = null;
        return vehicle;
    }
}
