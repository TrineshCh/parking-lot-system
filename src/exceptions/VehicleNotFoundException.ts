import { ParkingException } from './ParkingException';

// Exception thrown when a vehicle is not found in the parking system
export class VehicleNotFoundException extends ParkingException {
    constructor(vehicleNumber: string) {
        super(`Vehicle with number ${vehicleNumber} not found`);
        this.name = 'VehicleNotFoundException';
    }
}
