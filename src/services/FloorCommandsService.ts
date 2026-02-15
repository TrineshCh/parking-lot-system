import { FloorNumber } from '../types';
import { ParkingCoreService } from './CoreParkingService';
import { ParkingException } from '../exceptions';

// Service for handling floor management business logic
export class FloorCommandsService {
    constructor(private coreParking: ParkingCoreService) {}

    // Pure business logic - add floor
    addFloor(floorNumber: number, slotConfig: Map<number, number>): void {
        if (isNaN(floorNumber)) {
            throw new Error('Invalid floor number');
        }

        if (this.floorExists(floorNumber)) {
            throw new Error(`Floor ${floorNumber} already exists`);
        }

        if (slotConfig.size === 0) {
            throw new Error('No vehicle types configured');
        }

        this.coreParking.getFloorService().addFloor(floorNumber, slotConfig);
    }

    // Pure business logic - remove floor
    removeFloor(floorNumber: number): void {
        if (isNaN(floorNumber)) {
            throw new Error('Invalid floor number');
        }

        if (!this.floorExists(floorNumber)) {
            throw new Error(`Floor ${floorNumber} does not exist`);
        }

        this.coreParking.getFloorService().removeFloor(floorNumber);
    }

    // Pure business logic - add slot type to floor
    addSlotTypeToFloor(floorNumber: number, vehicleType: number, slotCount: number): void {
        if (isNaN(floorNumber)) {
            throw new Error('Invalid floor number');
        }

        if (isNaN(vehicleType) || vehicleType < 1 || vehicleType > 20) {
            throw new Error('Invalid vehicle type. Please enter a number between 1 and 20');
        }

        if (isNaN(slotCount) || slotCount < 1) {
            throw new Error('Invalid slot count. Please enter a positive number');
        }

        if (!this.floorExists(floorNumber)) {
            throw new Error(`Floor ${floorNumber} does not exist`);
        }

        this.coreParking.getFloorService().addSlotTypeToFloor(floorNumber, vehicleType, slotCount);
    }

    // Pure business logic - clear all vehicles
    clearAll(): number {
        const activeTickets = this.coreParking.getTicketService().getActiveTickets();
        for (const ticket of activeTickets) {
            this.coreParking.getTicketService().removeTicket(ticket.vehicleNumber);
        }
        return activeTickets.length;
    }

    // Helper method - check if floor exists
    private floorExists(floorNumber: number): boolean {
        const buildingStatus = this.coreParking.getBuildingService().getBuildingStatus();
        return buildingStatus.some((floor: any) => floor.floorNumber === floorNumber);
    }

    // Helper method - get building status
    getBuildingStatus() {
        return this.coreParking.getBuildingService().getBuildingStatus();
    }

    // Helper method - get vehicle types on floor
    getVehicleTypesOnFloor(floorNumber: number): string[] {
        return this.coreParking.getFloorService().getVehicleTypesOnFloor(floorNumber);
    }
}
