import { FloorNumber } from '../types';
import { ParkingTicket } from '../models/ParkingTicket';

// Interface for parking commands operations
export interface IParkingCommandsService {
    parkVehicle(vehicleNumber: string, wheelCount: number, preferredFloor?: FloorNumber): ParkingTicket;
    exitVehicle(ticketId: string): { amount: number; ticket: ParkingTicket };
}
