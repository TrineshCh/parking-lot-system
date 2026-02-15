import { ParkingException } from './ParkingException';

// Exception thrown when trying to park a duplicate vehicle
export class DuplicateVehicleException extends ParkingException {
    constructor(vehicleNumber: string) {
        super(`Vehicle with number ${vehicleNumber} is already parked`);
        this.name = 'DuplicateVehicleException';
    }
}
