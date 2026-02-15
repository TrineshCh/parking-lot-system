import { ParkingException } from './ParkingException';

// Exception thrown when no parking slots are available
export class NoSlotAvailableException extends ParkingException {
    constructor(vehicleType: number) {
        super(`No slot available for ${vehicleType}-wheelers`);
        this.name = 'NoSlotAvailableException';
    }
}
