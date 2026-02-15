import { ParkingException } from './ParkingException';

// Exception thrown for invalid vehicle numbers
export class InvalidVehicleNumberException extends ParkingException {
    constructor(vehicleNumber: string) {
        super(`Invalid vehicle number: ${vehicleNumber}`);
        this.name = 'InvalidVehicleNumberException';
    }
}
