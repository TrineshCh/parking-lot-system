// Base exception class for parking system
export class ParkingException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ParkingException';
    }
}
