import { createInterface, Interface } from 'readline';

// Controller for handling user interface interactions and presentation logic
export class UserInterfaceController {
    private rl: Interface;

    constructor() {
        this.rl = createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    askQuestion(question: string): Promise<string> {
        return new Promise((resolve) => {
            this.rl.question(question, (answer: string) => {
                resolve(answer);
            });
        });
    }

    showHeader(): void {
        console.clear();
        console.log('🏢 Interactive Multi-Floor Parking Lot Management System');
        console.log('======================================================');
        console.log('📍 Location: Multi-Story Shopping Mall Parking');
        console.log('💰 Rates: Starting from ₹10/hour for 2-wheelers');
        console.log('🏗️  Features: Dynamic floors, Smart allocation');
        console.log('📁 Structure: Organized into modular architecture');
        console.log('======================================================');
    }

    showMainMenu(): void {
        console.log('📋 Main Menu:');
        console.log('1. 🚗 Park Vehicle');
        console.log('2. 🚙 Exit Vehicle');
        console.log('3. 🏢 View Building Status');
        console.log('4. 🚗 View Parked Vehicles');
        console.log('5. ➕ Add New Floor');
        console.log('6. ➖ Remove Floor');
        console.log('7. 🔄 Add Slot Type to Floor');
        console.log('8. 🧹 Clear All Vehicles');
        console.log('9. ❌ Exit System');
        console.log('======================================================');
    }

    close(): void {
        this.rl.close();
    }
}
