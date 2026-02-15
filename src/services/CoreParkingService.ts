import { FloorNumber } from '../types';
import { Vehicle } from '../models/Vehicle';
import { ParkingTicket } from '../models/ParkingTicket';
import { ParkingFloor } from '../models/ParkingFloor';
import { ParkingSlot } from '../models/ParkingSlot';
import { ParkingException, DuplicateVehicleException, NoSlotAvailableException } from '../exceptions';
import { MultiFloorParkingLot } from './MultiFloorParkingLot';

// Core parking service - facade/wrapper around MultiFloorParkingLot
export class ParkingCoreService {
    private multiFloorLot: MultiFloorParkingLot;

    constructor(floorConfigs: Map<FloorNumber, Map<number, number>>) {
        this.multiFloorLot = new MultiFloorParkingLot(floorConfigs);
    }

    // CORE RESPONSIBILITY: Vehicle parking operations
    parkVehicle(vehicle: Vehicle, preferredFloor?: FloorNumber): ParkingTicket {
        return this.multiFloorLot.parkVehicle(vehicle, preferredFloor);
    }

    unparkVehicle(ticketId: string): { amount: number; ticket: ParkingTicket } {
        return this.multiFloorLot.unparkVehicle(ticketId);
    }

    // Delegate to MultiFloorParkingLot
    getTicketService() { 
        return {
            getTicketById: (id: string) => this.multiFloorLot.getTicketByTicketId(id),
            hasVehicle: (vehicleNumber: string) => this.multiFloorLot.getTicketByTicketId(vehicleNumber) !== undefined,
            removeTicket: (vehicleNumber: string) => this.multiFloorLot.removeTicket(vehicleNumber),
            getActiveTickets: () => this.multiFloorLot.getActiveTickets(),
            createTicket: () => { throw new Error('Use parkVehicle instead'); }
        };
    }

    getFloorService() { 
        return {
            getFloors: () => [], // Not needed - handled by MultiFloorParkingLot
            findAvailableSlot: (vehicleType: string, preferredFloor?: FloorNumber) => {
                // This logic is now internal to MultiFloorParkingLot
                return null;
            },
            findSlotById: (slotId: string) => {
                // This logic is now internal to MultiFloorParkingLot
                return null;
            },
            addFloor: (floorNumber: FloorNumber, slotConfig: Map<number, number>) => 
                this.multiFloorLot.addFloor(floorNumber, slotConfig),
            removeFloor: (floorNumber: FloorNumber) => 
                this.multiFloorLot.removeFloor(floorNumber),
            addSlotTypeToFloor: (floorNumber: FloorNumber, vehicleType: number, slotCount: number) => 
                this.multiFloorLot.addSlotTypeToFloor(floorNumber, vehicleType, slotCount),
            getVehicleTypesOnFloor: (floorNumber: FloorNumber) => 
                this.multiFloorLot.getVehicleTypesOnFloor(floorNumber)
        };
    }

    getBuildingService() { 
        return {
            getBuildingStatus: () => this.multiFloorLot.getBuildingStatus(),
            getTotalBuildingOccupancy: () => this.multiFloorLot.getTotalBuildingOccupancy(),
            getTotalBuildingCapacity: () => this.multiFloorLot.getTotalBuildingCapacity(),
            getBuildingOccupancySummary: () => {
                const occupancy = this.multiFloorLot.getTotalBuildingOccupancy();
                const capacity = this.multiFloorLot.getTotalBuildingCapacity();
                return {
                    totalOccupancy: occupancy,
                    totalCapacity: capacity,
                    occupancyPercentage: capacity > 0 ? parseFloat(((occupancy / capacity) * 100).toFixed(1)) : 0
                };
            }
        };
    }
}
