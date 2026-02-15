import { FloorNumber } from '../types';

// Interface for floor management operations
export interface IFloorCommandsService {
    addFloor(floorNumber: number, slotConfig: Map<number, number>): void;
    removeFloor(floorNumber: number): void;
    addSlotTypeToFloor(floorNumber: number, vehicleType: number, slotCount: number): void;
    clearAll(): number;
    getBuildingStatus(): { floorName: string; floorNumber: number; status: { vehicleType: string; available: number; total: number }[]; occupancy: number; capacity: number }[];
    getVehicleTypesOnFloor(floorNumber: number): string[];
}
