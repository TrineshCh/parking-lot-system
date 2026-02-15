import { FloorNumber } from '../types';
import { GenericVehicle } from '../models/Vehicle';
import { ParkingCoreService } from './CoreParkingService';
import { ParkingException } from '../exceptions';

// Service for handling parking business logic
export class ParkingCommandsService {
    constructor(private coreParking: ParkingCoreService) {}

    // Pure business logic - park vehicle
    parkVehicle(vehicleNumber: string, wheelCount: number, preferredFloor?: FloorNumber) {
        if (isNaN(wheelCount) || wheelCount < 1 || wheelCount > 20) {
            throw new Error('Invalid wheel count. Please enter a number between 1 and 20');
        }

        if (!vehicleNumber) {
            throw new Error('Vehicle number cannot be empty');
        }

        if (preferredFloor !== undefined && !this.floorExists(preferredFloor)) {
            throw new Error(`Floor ${preferredFloor} does not exist`);
        }

        const vehicle = new GenericVehicle(vehicleNumber, wheelCount);
        return this.coreParking.parkVehicle(vehicle, preferredFloor);
    }

    // Pure business logic - exit vehicle
    exitVehicle(ticketId: string) {
        if (!ticketId) {
            throw new Error('Ticket ID cannot be empty');
        }

        return this.coreParking.unparkVehicle(ticketId);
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
}
