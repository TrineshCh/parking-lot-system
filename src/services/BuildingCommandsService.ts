import { ParkingCoreService } from './CoreParkingService';

// Service for handling building-level operations
export class BuildingCommandsService {
    constructor(private coreParking: ParkingCoreService) {}

    // Building operation - get building status
    getBuildingStatus() {
        return this.coreParking.getBuildingService().getBuildingStatus();
    }

    // Building operation - get parked vehicles
    getParkedVehicles() {
        return this.coreParking.getTicketService().getActiveTickets();
    }

    // Building operation - get building occupancy summary
    getBuildingOccupancySummary() {
        return this.coreParking.getBuildingService().getBuildingOccupancySummary();
    }
}
