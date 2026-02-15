/**
 * Interactive Multi-Floor Parking Lot Application - CLI Interface
 * 
 * This is the main CLI application entry point that demonstrates
 * the working modular architecture.
 */

import { ParkingController } from './ParkingController';

// CLI Application class
export class InteractiveParkingApp {
    static async start(): Promise<void> {
        const parkingController = new ParkingController();
        await parkingController.start();
    }
}
