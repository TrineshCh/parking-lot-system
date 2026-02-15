import { ParkingTicket } from '../models/ParkingTicket';

// Interface for building-level operations
export interface IBuildingCommandsService {
    getBuildingStatus(): { floorName: string; floorNumber: number; status: { vehicleType: string; available: number; total: number }[]; occupancy: number; capacity: number }[];
    getParkedVehicles(): ParkingTicket[];
    getBuildingOccupancySummary(): { totalOccupancy: number; totalCapacity: number; occupancyPercentage: number };
}
