// Parking ticket representing a vehicle's parking session
export class ParkingTicket {
    constructor(
        public ticketId: string,
        public vehicleNumber: string,
        public vehicleType: number,
        public slotId: string,
        public entryTime: Date = new Date()
    ) {}

    public exitTime?: Date;

    exit(): void {
        this.exitTime = new Date();
    }

    getDuration(): number {
        const exit = this.exitTime || new Date();
        return (exit.getTime() - this.entryTime.getTime()) / (1000 * 60 * 60); // hours
    }
}
