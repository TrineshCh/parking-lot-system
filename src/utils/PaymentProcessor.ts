import { ParkingTicket } from '../models/ParkingTicket';

// Utility class for payment processing
export class PaymentProcessor {
    static calculateAndDisplayPayment(result: { amount: number; ticket: ParkingTicket }): void {
        const { amount, ticket } = result;
        const duration = ticket.getDuration();
        
        console.log(`Parking duration: ${duration.toFixed(2)} hours`);
        console.log(`Total charges: ₹${amount}`);
        console.log(`✅ Payment successful. Vehicle ${ticket.vehicleNumber} can now exit.`);
    }
}
