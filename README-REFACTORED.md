# 🏢 Organized Parking Lot System

## 📁 Project Structure

The parking system has been refactored into a modular architecture for better maintainability and scalability.

```
parking-lot-task/
├── src/
│   ├── types/
│   │   └── index.ts              # Type definitions
│   ├── exceptions/
│   │   └── index.ts              # Custom exception classes
│   ├── models/
│   │   ├── Vehicle.ts           # Vehicle classes
│   │   ├── ParkingSlot.ts       # Parking slot model
│   │   ├── ParkingTicket.ts     # Parking ticket model
│   │   └── ParkingFloor.ts     # Parking floor model
│   ├── services/
│   │   ├── ParkingLot.ts        # Single-floor parking service
│   │   ├── MultiFloorParkingLot.ts # Multi-floor parking service
│   │   └── InteractiveParkingService.ts # Interactive UI service
│   ├── controllers/
│   │   └── InteractiveParkingController.ts # Main application controller
│   ├── utils/
│   │   └── PaymentProcessor.ts # Payment processing utilities
│   └── index.ts                # Main exports
├── interactive-multi-floor-parking.ts        # Main entry point (12 lines)
├── interactive-multi-floor-parking.js         # Compiled version
├── package.json                        # Dependencies
└── README-REFACTORED.md               # This file
```

## 🚀 Features

### Core Functionality
- ✅ **Multi-floor parking** with dynamic floor management
- ✅ **Dynamic vehicle types** - supports any number of wheels
- ✅ **Smart floor allocation** with preferred floor support
- ✅ **Floor-wise status reporting**
- ✅ **Dynamic slot type addition** to existing floors
- ✅ **Real-time validation** for floor numbers and inputs

### Architecture Benefits
- 🏗️ **Modular design** - Each component in separate files
- 🔧 **Easy maintenance** - Clear separation of concerns
- 📦 **Reusable components** - Import what you need
- 🧪 **Testable** - Individual modules can be unit tested
- 📈 **Scalable** - Easy to add new features

## 🎮 Usage

### Run Demo (Non-Interactive)
```bash
# Compile
npx tsc parking-lot-system-refactored.ts --target es2020 --module commonjs --lib es2020 --esModuleInterop

# Run
node parking-lot-system-refactored.js
```

### Run Interactive System
```bash
# Compile
npx tsc interactive-multi-floor-parking-refactored.ts --target es2020 --module commonjs --lib es2020 --esModuleInterop

# Run
node interactive-multi-floor-parking-refactored.js
```

### Import in Your Project
```typescript
import {
    // Types
    FloorNumber,
    
    // Models
    GenericVehicle,
    
    // Services
    MultiFloorParkingLot,
    
    // Utils
    PaymentProcessor,
    
    // Exceptions
    ParkingException
} from './src/index';

// Create parking lot
const floorConfigs = new Map<FloorNumber, Map<number, number>>();
floorConfigs.set(0, new Map([[2, 5], [4, 3]]));
const parkingLot = new MultiFloorParkingLot(floorConfigs);

// Park vehicle
const vehicle = new GenericVehicle('KA-01-AB-1234', 2);
const ticket = parkingLot.parkVehicle(vehicle);
```

## 🏢 Interactive Menu Options

1. 🚗 **Park Vehicle** - Park with preferred floor option
2. 🚙 **Exit Vehicle** - Exit with payment calculation
3. 🏢 **View Building Status** - Floor-wise occupancy display
4. 🚗 **View Parked Vehicles** - List all active tickets
5. ➕ **Add New Floor** - Dynamic floor creation
6. ➖ **Remove Floor** - Remove empty floors
7. 🔄 **Add Slot Type to Floor** - Add vehicle types to existing floors
8. 🧹 **Clear All Vehicles** - Reset parking lot
9. ❌ **Exit System** - Close application

## 🔧 Key Improvements from Original

### Before (Single File)
- ❌ All code in one massive file (~1000+ lines)
- ❌ Hard to maintain and debug
- ❌ Difficult to test individual components
- ❌ Code reuse challenges

### After (Modular)
- ✅ Organized into logical modules
- ✅ Clear separation of concerns
- ✅ Easy to test individual components
- ✅ Reusable across projects
- ✅ Better IDE support and IntelliSense
- ✅ Easier to add new features

## 📋 Module Descriptions

### Types (`src/types/`)
- `FloorNumber` - Type alias for floor numbers
- `VehicleType` - Type alias for vehicle types
- `SlotType` - Type alias for slot types

### Exceptions (`src/exceptions/`)
- `ParkingException` - Base exception class
- `NoSlotAvailableException` - No slots available
- `InvalidTicketException` - Invalid ticket ID
- `DuplicateVehicleException` - Vehicle already parked
- `VehicleNotFoundException` - Vehicle not found
- `InvalidVehicleNumberException` - Invalid vehicle number

### Models (`src/models/`)
- `Vehicle` - Abstract base vehicle class
- `GenericVehicle` - Concrete implementation for any wheel count
- `ParkingSlot` - Individual parking slot
- `ParkingTicket` - Parking session ticket
- `ParkingFloor` - Floor management

### Services (`src/services/`)
- `ParkingLot` - Single-floor parking management
- `MultiFloorParkingLot` - Multi-floor parking management

### Utils (`src/utils/`)
- `PaymentProcessor` - Payment calculation and display

## 🎯 Future Enhancements

The modular structure makes it easy to add:
- 🗄️ **Database integration** - Add persistence layer
- 🌐 **REST API** - Add HTTP endpoints
- 📊 **Analytics** - Add reporting module
- 🔔 **Notifications** - Add alert system
- 📱 **Mobile app** - Reuse models in mobile app

## 🧪 Testing

The modular structure enables:
- 📄 **Unit tests** for individual components
- 🔗 **Integration tests** for services
- 🎭 **Mock tests** for external dependencies
- 📊 **Coverage reports** for code quality

---

**🎉 The refactored system maintains all original functionality while providing a clean, maintainable, and scalable architecture!**
