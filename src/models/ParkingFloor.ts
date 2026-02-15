import { FloorNumber } from '../types';
import { SlotType } from '../types';
import { ParkingSlot } from './ParkingSlot';

// ParkingFloor class demonstrating floor-level management
export class ParkingFloor {
    private _floorNumber: FloorNumber;
    private _slots: ParkingSlot[];
    private _floorName: string;

    constructor(floorNumber: FloorNumber, slotConfig: Map<number, number>) {
        this._floorNumber = floorNumber;
        this._slots = [];
        this._floorName = this.getFloorName(floorNumber);

        // Initialize slots for this floor
        for (const [vehicleType, slotCount] of slotConfig) {
            for (let i = 1; i <= slotCount; i++) {
                const slotId = `${this._floorName}-${vehicleType}W-${i}`;
                this._slots.push(new ParkingSlot(slotId, vehicleType.toString() as SlotType));
            }
        }
    }

    private getFloorName(floorNumber: FloorNumber): string {
        if (floorNumber === 0) {
            return 'G'; // Ground floor
        } else if (floorNumber < 0) {
            return `B${Math.abs(floorNumber)}`; // Basement: B1, B2, etc.
        } else {
            return floorNumber.toString(); // Upper floors: 1, 2, 3, etc.
        }
    }

    get floorNumber(): FloorNumber { 
        return this._floorNumber; 
    }
    
    get floorName(): string { 
        return this._floorName; 
    }
    
    get slots(): ParkingSlot[] { 
        return this._slots; 
    }

    findAvailableSlot(vehicleType: string): ParkingSlot | null {
        return this._slots.find(slot => 
            !slot.isOccupied && slot.slotType === vehicleType
        ) || null;
    }

    getAvailableSlotsCount(vehicleType: string): number {
        return this._slots.filter(slot => 
            !slot.isOccupied && slot.slotType === vehicleType
        ).length;
    }

    getTotalSlotsCount(vehicleType: string): number {
        return this._slots.filter(slot => 
            slot.slotType === vehicleType
        ).length;
    }

    getConfiguredVehicleTypes(): string[] {
        const vehicleTypes = new Set<string>();
        this._slots.forEach(slot => vehicleTypes.add(slot.slotType));
        return Array.from(vehicleTypes).sort((a, b) => parseInt(a) - parseInt(b));
    }

    getFloorStatus(): { vehicleType: string; available: number; total: number }[] {
        const vehicleTypes = this.getConfiguredVehicleTypes();
        return vehicleTypes.map(type => ({
            vehicleType: type,
            available: this.getAvailableSlotsCount(type),
            total: this.getTotalSlotsCount(type)
        }));
    }

    getTotalOccupancy(): number {
        return this._slots.filter(slot => slot.isOccupied).length;
    }

    getTotalCapacity(): number {
        return this._slots.length;
    }
}
