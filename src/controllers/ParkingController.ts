import { FloorNumber } from '../types';
import { ParkingCoreService } from '../services/CoreParkingService';
import { UserInterfaceController } from './UserInterfaceController';
import { ParkingCommandsService } from '../services/ParkingCommandsService';
import { BuildingCommandsService } from '../services/BuildingCommandsService';
import { FloorCommandsService } from '../services/FloorCommandsService';

// Parking controller with separated responsibilities
export class ParkingController {
    private coreParking: ParkingCoreService; // Core Parking Logic
    private uiService: UserInterfaceController; // User Interface
    private parkingCommands: ParkingCommandsService; // Vehicle Parking/Exiting
    private buildingCommands: BuildingCommandsService; // Building Status
    private floorCommands: FloorCommandsService; // Floor Management

    constructor() {
        // Initialize with default 3-floor configuration
        const floorConfigs = new Map<FloorNumber, Map<number, number>>();
        
        // Ground floor (0) - mixed vehicle types
        const groundFloorConfig = new Map<number, number>();
        groundFloorConfig.set(2, 8);   // 8 two-wheeler slots
        groundFloorConfig.set(4, 5);   // 5 four-wheeler slots
        groundFloorConfig.set(6, 2);   // 2 six-wheeler slots
        floorConfigs.set(0, groundFloorConfig);

        // First floor (1) - larger vehicles
        const firstFloorConfig = new Map<number, number>();
        firstFloorConfig.set(2, 4);   // 4 two-wheeler slots
        firstFloorConfig.set(4, 8);   // 8 four-wheeler slots
        firstFloorConfig.set(6, 4);   // 4 six-wheeler slots
        firstFloorConfig.set(8, 3);   // 3 eight-wheeler slots
        floorConfigs.set(1, firstFloorConfig);

        // Second floor (2) - specialized for large vehicles
        const secondFloorConfig = new Map<number, number>();
        secondFloorConfig.set(4, 3);   // 3 four-wheeler slots
        secondFloorConfig.set(8, 5);   // 5 eight-wheeler slots
        secondFloorConfig.set(10, 4);  // 4 ten-wheeler slots
        secondFloorConfig.set(12, 2);  // 2 twelve-wheeler slots
        floorConfigs.set(2, secondFloorConfig);

        // Initialize services
        this.coreParking = new ParkingCoreService(floorConfigs);
        this.uiService = new UserInterfaceController();
        this.parkingCommands = new ParkingCommandsService(this.coreParking);
        this.buildingCommands = new BuildingCommandsService(this.coreParking);
        this.floorCommands = new FloorCommandsService(this.coreParking);
    }

    async start(): Promise<void> {
        console.log('🎉 Welcome to Interactive Multi-Floor Parking Lot System!');
        await this.uiService.askQuestion('Press Enter to start...');

        while (true) {
            this.uiService.showHeader();
            this.uiService.showMainMenu();
            
            const choice = await this.uiService.askQuestion('Enter your choice (1-9): ');

            switch (choice) {
                case '1':
                    await this.handleParkVehicle();
                    break;
                case '2':
                    await this.handleExitVehicle();
                    break;
                case '3':
                    await this.handleShowBuildingStatus();
                    break;
                case '4':
                    await this.handleShowVehicles();
                    break;
                case '5':
                    await this.handleAddFloor();
                    break;
                case '6':
                    await this.handleRemoveFloor();
                    break;
                case '7':
                    await this.handleAddSlotTypeToFloor();
                    break;
                case '8':
                    await this.handleClearAll();
                    break;
                case '9':
                    console.log('\n👋 Thank you for using Multi-Floor Parking Lot System!');
                    console.log('🏢 Have a great day!');
                    this.uiService.close();
                    return;
                default:
                    console.log('❌ Invalid choice. Please enter a number between 1 and 9.');
                    await this.uiService.askQuestion('Press Enter to continue...');
            }
        }
    }

    // UI + Business Logic handlers
    async handleParkVehicle(): Promise<void> {
        console.log('\n🚗 Park New Vehicle');
        console.log('-------------------');
        
        const wheelCountInput = await this.uiService.askQuestion('Enter number of wheels (2, 4, 6, 8, 10, 12, etc.): ');
        const wheelCount = parseInt(wheelCountInput);
        
        const vehicleNumber = await this.uiService.askQuestion('Enter vehicle number (e.g., KA-01-AB-1234): ');
        
        const buildingStatus = this.buildingCommands.getBuildingStatus();
        console.log('\n📍 Available Floors:');
        buildingStatus.forEach((floor: any) => {
            console.log(`   Floor ${floor.floorName}: ${floor.occupancy}/${floor.capacity} occupied`);
        });
        
        const preferredFloorInput = await this.uiService.askQuestion('Enter preferred floor number (or press Enter for auto-allocation): ');
        let preferredFloor: FloorNumber | undefined;
        if (preferredFloorInput) {
            preferredFloor = parseInt(preferredFloorInput);
        }

        try {
            const ticket = this.parkingCommands.parkVehicle(vehicleNumber, wheelCount, preferredFloor);
            
            console.log('\n✅ Vehicle parked successfully!');
            console.log('🎫 ================================');
            console.log(`🎫 Ticket ID: ${ticket.ticketId}`);
            console.log(`📍 Slot: ${ticket.slotId}`);
            console.log(`⏰ Entry Time: ${ticket.entryTime.toLocaleString()}`);
            console.log(`🚗 Vehicle Type: ${wheelCount}-wheeler`);
            console.log('🎫 ================================');
            
        } catch (error) {
            console.log(`❌ ${(error as Error).message}`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleExitVehicle(): Promise<void> {
        console.log('\n🚙 Exit Vehicle');
        console.log('----------------');
        
        const ticketId = await this.uiService.askQuestion('Enter ticket ID: ');

        try {
            const result = this.parkingCommands.exitVehicle(ticketId);
            
            console.log('\n💰 Payment Details:');
            console.log(`Parking duration: ${result.ticket.getDuration().toFixed(2)} hours`);
            console.log(`Total charges: ₹${result.amount}`);
            console.log(`✅ Payment successful. Vehicle ${result.ticket.vehicleNumber} can now exit.`);
            
        } catch (error) {
            console.log(`❌ Exit failed: ${(error as Error).message}`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleShowBuildingStatus(): Promise<void> {
        console.log('\n🏢 Building Status');
        console.log('==================');
        
        const buildingStatus = this.buildingCommands.getBuildingStatus();
        
        if (buildingStatus.length === 0) {
            console.log('No floors configured.');
        } else {
            buildingStatus.forEach((floor: any) => {
                console.log(`\n📍 Floor ${floor.floorName} (${floor.occupancy}/${floor.capacity} occupied):`);
                floor.status.forEach((status: any) => {
                    console.log(`  ${status.vehicleType}-Wheelers: ${status.available}/${status.total} available`);
                });
            });
            
            const summary = this.buildingCommands.getBuildingOccupancySummary();
            console.log(`\n📊 Total Building: ${summary.totalOccupancy}/${summary.totalCapacity} (${summary.occupancyPercentage}% full)`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleShowVehicles(): Promise<void> {
        console.log('\n🚗 Parked Vehicles');
        console.log('===================');
        
        const activeTickets = this.buildingCommands.getParkedVehicles();
        
        if (activeTickets.length === 0) {
            console.log('No vehicles currently parked.');
        } else {
            activeTickets.forEach((ticket: any, index: number) => {
                console.log(`\n${index + 1}. 🎫 ${ticket.ticketId}`);
                console.log(`   🚗 Vehicle: ${ticket.vehicleNumber} (${ticket.vehicleType}-wheelers)`);
                console.log(`   📍 Slot: ${ticket.slotId}`);
                console.log(`   ⏰ Entry: ${ticket.entryTime.toLocaleString()}`);
            });
            
            console.log(`\n📊 Total parked vehicles: ${activeTickets.length}`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleAddFloor(): Promise<void> {
        console.log('\n➕ Add New Floor');
        console.log('------------------');
        
        const floorNumberInput = await this.uiService.askQuestion('Enter floor number (0=Ground, 1=First, etc.): ');
        const floorNumber = parseInt(floorNumberInput);

        const slotConfig = new Map<number, number>();
        
        while (true) {
            const vehicleTypeInput = await this.uiService.askQuestion('Enter vehicle type (number of wheels, or press Enter to finish): ');
            if (!vehicleTypeInput) break;
            
            const vehicleType = parseInt(vehicleTypeInput);
            const slotCountInput = await this.uiService.askQuestion(`Enter number of slots for ${vehicleType}-wheelers: `);
            const slotCount = parseInt(slotCountInput);

            slotConfig.set(vehicleType, slotCount);
            console.log(`✅ Added ${slotCount} slots for ${vehicleType}-wheelers`);
        }

        try {
            this.floorCommands.addFloor(floorNumber, slotConfig);
            console.log(`✅ Floor ${floorNumber} added successfully with ${Array.from(slotConfig.values()).reduce((a, b) => a + b, 0)} total slots`);
            
        } catch (error) {
            console.log(`❌ ${(error as Error).message}`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleRemoveFloor(): Promise<void> {
        console.log('\n➖ Remove Floor');
        console.log('-----------------');
        
        const buildingStatus = this.floorCommands.getBuildingStatus();
        if (buildingStatus.length === 0) {
            console.log('❌ No floors available to remove.');
            await this.uiService.askQuestion('Press Enter to continue...');
            return;
        }

        console.log('📍 Available Floors:');
        buildingStatus.forEach((floor: any) => {
            console.log(`   Floor ${floor.floorName} (${floor.floorNumber}): ${floor.occupancy}/${floor.capacity} occupied`);
        });
        
        const floorNumberInput = await this.uiService.askQuestion('Enter floor number to remove: ');
        const floorNumber = parseInt(floorNumberInput);

        try {
            this.floorCommands.removeFloor(floorNumber);
            console.log(`✅ Floor ${floorNumber} removed successfully`);
            
        } catch (error) {
            console.log(`❌ ${(error as Error).message}`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleAddSlotTypeToFloor(): Promise<void> {
        console.log('\n🔄 Add Slot Type to Floor');
        console.log('-------------------------');
        
        const buildingStatus = this.floorCommands.getBuildingStatus();
        if (buildingStatus.length === 0) {
            console.log('❌ No floors available. Please add a floor first.');
            await this.uiService.askQuestion('Press Enter to continue...');
            return;
        }
        
        console.log('📍 Available Floors:');
        buildingStatus.forEach((floor: any) => {
            console.log(`   Floor ${floor.floorName} (${floor.floorNumber}): ${floor.occupancy}/${floor.capacity} occupied`);
            console.log(`   Current vehicle types: ${floor.status.map((s: any) => `${s.vehicleType}-W`).join(', ')}`);
        });
        
        const floorNumberInput = await this.uiService.askQuestion('Enter floor number to add slot type: ');
        const floorNumber = parseInt(floorNumberInput);

        const existingTypes = this.floorCommands.getVehicleTypesOnFloor(floorNumber);
        console.log(`\n📍 Current vehicle types on floor ${floorNumber}: ${existingTypes.join(', ') || 'None'}`);
        
        const vehicleTypeInput = await this.uiService.askQuestion('Enter new vehicle type (number of wheels, e.g., 16): ');
        const vehicleType = parseInt(vehicleTypeInput);

        const slotCountInput = await this.uiService.askQuestion(`Enter number of slots for ${vehicleType}-wheelers: `);
        const slotCount = parseInt(slotCountInput);

        try {
            this.floorCommands.addSlotTypeToFloor(floorNumber, vehicleType, slotCount);
            console.log(`✅ Successfully added ${slotCount} slots for ${vehicleType}-wheelers to floor ${floorNumber}!`);
            
        } catch (error) {
            console.log(`❌ ${(error as Error).message}`);
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }

    async handleClearAll(): Promise<void> {
        console.log('\n🧹 Clear All Vehicles');
        console.log('====================');
        
        const confirm = await this.uiService.askQuestion('⚠️  Are you sure you want to clear all vehicles? (yes/no): ');
        
        if (confirm.toLowerCase() === 'yes') {
            const clearedCount = this.floorCommands.clearAll();
            console.log(`✅ Cleared ${clearedCount} vehicles from the parking lot`);
        } else {
            console.log('❌ Operation cancelled.');
        }
        
        await this.uiService.askQuestion('\nPress Enter to continue...');
    }
}
