import { ParkingException } from './ParkingException';

// Exception thrown for invalid ticket operations
export class InvalidTicketException extends ParkingException {
    constructor(ticketId: string) {
        super(`Invalid ticket: ${ticketId}`);
        this.name = 'InvalidTicketException';
    }
}
