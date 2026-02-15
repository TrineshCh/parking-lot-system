import { FloorNumber } from '../types';
import { Vehicle } from '../models/Vehicle';
import { ParkingTicket } from '../models/ParkingTicket';
import { ParkingFloor } from '../models/ParkingFloor';
import { ParkingSlot } from '../models/ParkingSlot';
import { ParkingException, DuplicateVehicleException, NoSlotAvailableException } from '../exceptions';

// Multi-floor parking lot
export class MultiFloorParkingLot {
    private floors: ParkingFloor[];
    private vehicleToTicket: Map<string, ParkingTicket>;

    constructor(floorConfigs: Map<FloorNumber, Map<number, number>>) {
        this.floors = [];
        this.vehicleToTicket = new Map();

        // Initialize floors
        for (const [floorNumber, slotConfig] of floorConfigs) {
            this.floors.push(new ParkingFloor(floorNumber, slotConfig));
        }

        this.floors.sort((a, b) => a.floorNumber - b.floorNumber);
    }

    private findAvailableSlotAcrossFloors(vehicleType: string, preferredFloor?: FloorNumber): { floor: ParkingFloor; slot: any } | null {
        if (preferredFloor !== undefined) {
            const floor = this.floors.find(f => f.floorNumber === preferredFloor);
            if (!floor) {
                throw new ParkingException(`Floor ${preferredFloor} does not exist`);
            }
            const slot = floor.findAvailableSlot(vehicleType);
            if (slot) {
                return { floor, slot };
            }
        }

        for (const floor of this.floors) {
            const slot = floor.findAvailableSlot(vehicleType);
            if (slot) {
                return { floor, slot };
            }
        }

        return null;
    }

    private generateTicketId(): string {
        return `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    parkVehicle(vehicle: Vehicle, preferredFloor?: FloorNumber): ParkingTicket {
        if (this.vehicleToTicket.has(vehicle.vehicleNumber)) {
            throw new DuplicateVehicleException(vehicle.vehicleNumber);
        }

        const vehicleTypeStr = vehicle.vehicleType;
        const isVehicleTypeSupported = this.floors.some(floor => 
            floor.getConfiguredVehicleTypes().includes(vehicleTypeStr)
        );

        if (!isVehicleTypeSupported) {
            throw new ParkingException(`No slots configured for ${vehicleTypeStr}-wheelers across all floors`);
        }

        const result = this.findAvailableSlotAcrossFloors(vehicleTypeStr, preferredFloor);
        if (!result) {
            const vehicleType = parseInt(vehicleTypeStr);
            throw new NoSlotAvailableException(vehicleType);
        }

        result.slot.parkVehicle(vehicle);

        const ticketId = this.generateTicketId();
        const ticket = new ParkingTicket(ticketId, vehicle.vehicleNumber, vehicle.vehicleTypeNumber, result.slot.slotId);
        
        this.vehicleToTicket.set(vehicle.vehicleNumber, ticket);

        return ticket;
    }

    unparkVehicle(ticketId: string): { amount: number; ticket: ParkingTicket } {
        const ticket = this.getTicketByTicketId(ticketId);
        
        if (!ticket) {
            throw new ParkingException(`Invalid ticket: ${ticketId}`);
        }

        // Find the floor and slot containing this ticket
        let slot = null;
        for (const floor of this.floors) {
            const foundSlot = floor.slots.find(s => s.slotId === ticket.slotId);
            if (foundSlot) {
                slot = foundSlot;
                break;
            }
        }

        if (!slot) {
            throw new ParkingException(`Slot not found: ${ticket.slotId}`);
        }

        const vehicle = slot.vehicle;
        if (!vehicle) {
            throw new ParkingException(`No vehicle found in slot: ${ticket.slotId}`);
        }

        slot.unparkVehicle();
        ticket.exit();

        const duration = ticket.getDuration();
        const amount = vehicle.getParkingCharge(duration);

        return { amount, ticket };
    }

    getTicketByTicketId(ticketId: string): ParkingTicket | undefined {
        for (const ticket of this.vehicleToTicket.values()) {
            if (ticket.ticketId === ticketId) {
                return ticket;
            }
        }
        return undefined;
    }

    removeTicket(vehicleNumber: string): void {
        this.vehicleToTicket.delete(vehicleNumber);
    }

    getActiveTickets(): ParkingTicket[] {
        const activeTickets: ParkingTicket[] = [];
        for (const ticket of this.vehicleToTicket.values()) {
            if (ticket.exitTime === undefined) {
                activeTickets.push(ticket);
            }
        }
        return activeTickets;
    }

    getBuildingStatus(): { floorName: string; floorNumber: number; status: { vehicleType: string; available: number; total: number }[]; occupancy: number; capacity: number }[] {
        return this.floors.map(floor => ({
            floorName: floor.floorName,
            floorNumber: floor.floorNumber,
            status: floor.getFloorStatus(),
            occupancy: floor.getTotalOccupancy(),
            capacity: floor.getTotalCapacity()
        }));
    }

    getAvailableSlotsCount(vehicleType: string): number {
        return this.floors.reduce((total, floor) => 
            total + floor.getAvailableSlotsCount(vehicleType), 0
        );
    }

    getTotalSlotsCount(vehicleType: string): number {
        return this.floors.reduce((total, floor) => 
            total + floor.getTotalSlotsCount(vehicleType), 0
        );
    }

    getConfiguredVehicleTypes(): string[] {
        const allVehicleTypes = new Set<string>();
        this.floors.forEach(floor => {
            floor.getConfiguredVehicleTypes().forEach(type => 
                allVehicleTypes.add(type)
            );
        });
        return Array.from(allVehicleTypes).sort((a, b) => parseInt(a) - parseInt(b));
    }

    getTotalBuildingOccupancy(): number {
        return this.floors.reduce((total, floor) => 
            total + floor.getTotalOccupancy(), 0
        );
    }

    getTotalBuildingCapacity(): number {
        return this.floors.reduce((total, floor) => 
            total + floor.getTotalCapacity(), 0
        );
    }

    addFloor(floorNumber: FloorNumber, slotConfig: Map<number, number>): void {
        // Check if floor already exists
        const existingFloor = this.floors.find(f => f.floorNumber === floorNumber);
        if (existingFloor) {
            throw new ParkingException(`Floor ${floorNumber} already exists`);
        }

        const newFloor = new ParkingFloor(floorNumber, slotConfig);
        this.floors.push(newFloor);
        this.floors.sort((a, b) => a.floorNumber - b.floorNumber);
    }

    removeFloor(floorNumber: FloorNumber): void {
        const floorIndex = this.floors.findIndex(f => f.floorNumber === floorNumber);
        if (floorIndex === -1) {
            throw new ParkingException(`Floor ${floorNumber} does not exist`);
        }

        const floor = this.floors[floorIndex];
        if (floor.getTotalOccupancy() > 0) {
            throw new ParkingException(`Floor has occupied vehicles, cannot remove`);
        }

        this.floors.splice(floorIndex, 1);
    }

    getNextAvailableFloorNumber(): FloorNumber {
        if (this.floors.length === 0) {
            return 0;
        }

        const highestFloor = Math.max(...this.floors.map(f => f.floorNumber));
        return highestFloor + 1;
    }

    // Method to add new vehicle type to existing floor
    addSlotTypeToFloor(floorNumber: FloorNumber, vehicleType: number, slotCount: number): void {
        const floor = this.floors.find(f => f.floorNumber === floorNumber);
        if (!floor) {
            throw new ParkingException(`Floor ${floorNumber} does not exist`);
        }

        // Check if this vehicle type already exists on this floor
        const existingSlots = floor.slots.filter(slot => slot.slotType === vehicleType.toString());
        if (existingSlots.length > 0) {
            throw new ParkingException(`Vehicle type ${vehicleType}-wheelers already exists on floor ${floor.floorName}`);
        }

        // Add new slots for this vehicle type
        const floorName = floor.floorName;
        const currentSlotCount = floor.slots.length;
        
        for (let i = 1; i <= slotCount; i++) {
            const slotId = `${floorName}-${vehicleType}W-${i}`;
            floor.slots.push(new ParkingSlot(slotId, vehicleType.toString()));
        }
    }

    // Method to get available vehicle types on a specific floor
    getVehicleTypesOnFloor(floorNumber: FloorNumber): string[] {
        const floor = this.floors.find(f => f.floorNumber === floorNumber);
        if (!floor) {
            throw new ParkingException(`Floor ${floorNumber} does not exist`);
        }

        return floor.getConfiguredVehicleTypes();
    }
}