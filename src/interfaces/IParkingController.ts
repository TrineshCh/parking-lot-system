import { FloorNumber } from '../types';
import { ParkingTicket } from '../models/ParkingTicket';

// Interface for parking controller operations
export interface IParkingController {
    start(): Promise<void>;
}
