/**
 * Interactive Multi-Floor Parking Lot CLI Application
 * 
 * Main entry point for the interactive parking system.
 * This file demonstrates the modular architecture with proper interface separation.
 */

import { InteractiveParkingApp } from './src/interfaces/cli';

// Start the interactive parking application
InteractiveParkingApp.start().catch(console.error);
