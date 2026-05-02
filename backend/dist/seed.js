"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const bcrypt = __importStar(require("bcrypt"));
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/driveelite';
const carImages = {
    bmw: [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
        'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800',
    ],
    audi: [
        'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
    ],
    mercedes: [
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
    ],
    tesla: [
        'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
        'https://images.unsplash.com/photo-1571127236794-81c92ace6fc6?w=800',
    ],
    toyota: [
        'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
        'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800',
    ],
    porsche: [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
    ],
    lamborghini: [
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
        'https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800',
    ],
    ferrari: [
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
        'https://images.unsplash.com/photo-1508974239320-0a029497e820?w=800',
    ],
    honda: [
        'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800',
    ],
    ford: [
        'https://images.unsplash.com/photo-1551830820-330a71b99659?w=800',
    ],
};
const cars = [
    {
        name: 'BMW 7 Series', brand: 'BMW', pricePerDay: 299, category: 'Luxury',
        images: carImages.bmw, rating: 4.9, totalReviews: 128,
        description: 'The pinnacle of BMW luxury — commanding presence with unparalleled comfort.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 523, topSpeed: 250 },
        color: '#1a1a2e', isAvailable: true,
    },
    {
        name: 'BMW X5 M', brand: 'BMW', pricePerDay: 249, category: 'SUV',
        images: carImages.bmw, rating: 4.8, totalReviews: 95,
        description: 'Performance SUV that dominates both roads and race tracks.',
        specs: { seats: 7, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 617, topSpeed: 290 },
        color: '#2d3748', isAvailable: true,
    },
    {
        name: 'BMW M4 Competition', brand: 'BMW', pricePerDay: 279, category: 'Sports',
        images: carImages.bmw, rating: 4.9, totalReviews: 76,
        description: 'Pure motorsport DNA distilled into a street-legal icon.',
        specs: { seats: 4, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 510, topSpeed: 290 },
        color: '#1e3a5f', isAvailable: true,
    },
    {
        name: 'BMW iX', brand: 'BMW', pricePerDay: 229, category: 'Electric',
        images: carImages.bmw, rating: 4.7, totalReviews: 62,
        description: 'Future-forward electric SAV with stunning range and luxury.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 516, topSpeed: 200 },
        color: '#0f172a', isAvailable: true,
    },
    {
        name: 'Audi A8 L', brand: 'Audi', pricePerDay: 289, category: 'Luxury',
        images: carImages.audi, rating: 4.9, totalReviews: 143,
        description: 'The flagship Audi — sophisticated executive saloon with avant-garde tech.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 563, topSpeed: 250 },
        color: '#1c1c1e', isAvailable: true,
    },
    {
        name: 'Audi e-tron GT', brand: 'Audi', pricePerDay: 259, category: 'Electric',
        images: carImages.audi, rating: 4.8, totalReviews: 89,
        description: 'Breathtaking electric gran turismo — zero emissions, maximum drama.',
        specs: { seats: 4, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 598, topSpeed: 250 },
        color: '#2c2c54', isAvailable: true,
    },
    {
        name: 'Audi Q8 RSQ8', brand: 'Audi', pricePerDay: 269, category: 'SUV',
        images: carImages.audi, rating: 4.8, totalReviews: 71,
        description: 'The super-SUV — combining supercar performance with SUV practicality.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 591, topSpeed: 280 },
        color: '#1a1a2e', isAvailable: true,
    },
    {
        name: 'Audi A4 Avant', brand: 'Audi', pricePerDay: 149, category: 'Sedan',
        images: carImages.audi, rating: 4.6, totalReviews: 201,
        description: 'Refined German engineering meets everyday versatility.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 201, topSpeed: 248 },
        color: '#374151', isAvailable: true,
    },
    {
        name: 'Mercedes S-Class', brand: 'Mercedes', pricePerDay: 349, category: 'Luxury',
        images: carImages.mercedes, rating: 5.0, totalReviews: 187,
        description: 'The best or nothing — the S-Class defines luxury automotive excellence.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 496, topSpeed: 250 },
        color: '#0f0f0f', isAvailable: true,
    },
    {
        name: 'Mercedes AMG GT 63', brand: 'Mercedes', pricePerDay: 399, category: 'Sports',
        images: carImages.mercedes, rating: 4.9, totalReviews: 64,
        description: 'Where hand-crafted performance meets uncompromising luxury.',
        specs: { seats: 4, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 630, topSpeed: 315 },
        color: '#1a0a0a', isAvailable: true,
    },
    {
        name: 'Mercedes GLE 63 AMG', brand: 'Mercedes', pricePerDay: 299, category: 'SUV',
        images: carImages.mercedes, rating: 4.8, totalReviews: 93,
        description: 'AMG performance SUV — command every road with authority.',
        specs: { seats: 7, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 577, topSpeed: 270 },
        color: '#1f2937', isAvailable: true,
    },
    {
        name: 'Mercedes EQS 580', brand: 'Mercedes', pricePerDay: 329, category: 'Electric',
        images: carImages.mercedes, rating: 4.7, totalReviews: 55,
        description: 'The electric future of luxury — hyperscreen technology meets silence.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 516, topSpeed: 210 },
        color: '#0a0a1a', isAvailable: true,
    },
    {
        name: 'Mercedes C-Class AMG', brand: 'Mercedes', pricePerDay: 199, category: 'Sedan',
        images: carImages.mercedes, rating: 4.7, totalReviews: 158,
        description: 'Sport meets sophistication in this perfectly balanced German sedan.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 429, topSpeed: 270 },
        color: '#27272a', isAvailable: false,
    },
    {
        name: 'Tesla Model S Plaid', brand: 'Tesla', pricePerDay: 279, category: 'Electric',
        images: carImages.tesla, rating: 4.9, totalReviews: 212,
        description: 'Fastest production car — 0-60 in 1.99 seconds. The future is here.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 1020, topSpeed: 322 },
        color: '#cc0000', isAvailable: true,
    },
    {
        name: 'Tesla Model X', brand: 'Tesla', pricePerDay: 239, category: 'SUV',
        images: carImages.tesla, rating: 4.8, totalReviews: 167,
        description: 'Falcon wing doors, ludicrous performance — redefining the SUV.',
        specs: { seats: 7, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 670, topSpeed: 250 },
        color: '#ffffff', isAvailable: true,
    },
    {
        name: 'Tesla Model 3 Performance', brand: 'Tesla', pricePerDay: 149, category: 'Electric',
        images: carImages.tesla, rating: 4.7, totalReviews: 289,
        description: 'The world\'s best-selling EV — performance meets efficiency.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 513, topSpeed: 261 },
        color: '#e5e7eb', isAvailable: true,
    },
    {
        name: 'Tesla Cybertruck', brand: 'Tesla', pricePerDay: 199, category: 'Truck',
        images: carImages.tesla, rating: 4.6, totalReviews: 88,
        description: 'Bulletproof exterior, beast-mode performance — the truck reimagined.',
        specs: { seats: 6, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 845, topSpeed: 209 },
        color: '#9ca3af', isAvailable: true,
    },
    {
        name: 'Toyota Land Cruiser 300', brand: 'Toyota', pricePerDay: 199, category: 'SUV',
        images: carImages.toyota, rating: 4.8, totalReviews: 176,
        description: 'Legendary off-road capability meets premium interior refinement.',
        specs: { seats: 8, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 409, topSpeed: 210 },
        color: '#4b5563', isAvailable: true,
    },
    {
        name: 'Toyota Supra GR', brand: 'Toyota', pricePerDay: 219, category: 'Sports',
        images: carImages.toyota, rating: 4.7, totalReviews: 94,
        description: 'The icon is reborn — pure Japanese sports car heritage.',
        specs: { seats: 2, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 382, topSpeed: 250 },
        color: '#b45309', isAvailable: true,
    },
    {
        name: 'Toyota Camry XSE', brand: 'Toyota', pricePerDay: 89, category: 'Sedan',
        images: carImages.toyota, rating: 4.5, totalReviews: 342,
        description: 'Reliable comfort sedan — perfect for business travel.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Hybrid', year: 2024, horsepower: 301, topSpeed: 210 },
        color: '#1f2937', isAvailable: true,
    },
    {
        name: 'Toyota RAV4 Prime', brand: 'Toyota', pricePerDay: 119, category: 'SUV',
        images: carImages.toyota, rating: 4.6, totalReviews: 218,
        description: 'Plug-in hybrid SUV — adventure ready with green credentials.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Hybrid', year: 2024, horsepower: 302, topSpeed: 180 },
        color: '#374151', isAvailable: false,
    },
    {
        name: 'Porsche 911 Turbo S', brand: 'Porsche', pricePerDay: 449, category: 'Sports',
        images: carImages.porsche, rating: 5.0, totalReviews: 73,
        description: 'The benchmark sports car — no compromises, no excuses, pure exhilaration.',
        specs: { seats: 4, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 650, topSpeed: 330 },
        color: '#7c3aed', isAvailable: true,
    },
    {
        name: 'Porsche Cayenne Turbo', brand: 'Porsche', pricePerDay: 349, category: 'SUV',
        images: carImages.porsche, rating: 4.9, totalReviews: 61,
        description: 'Sports car performance in an SUV body — the best of both worlds.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 541, topSpeed: 286 },
        color: '#1e1b4b', isAvailable: true,
    },
    {
        name: 'Porsche Taycan Turbo S', brand: 'Porsche', pricePerDay: 399, category: 'Electric',
        images: carImages.porsche, rating: 4.9, totalReviews: 48,
        description: 'Electric performance redefined — 0-100 in 2.8s, zero guilt.',
        specs: { seats: 4, transmission: 'Automatic', fuel: 'Electric', year: 2024, horsepower: 761, topSpeed: 260 },
        color: '#172554', isAvailable: true,
    },
    {
        name: 'Lamborghini Huracán EVO', brand: 'Lamborghini', pricePerDay: 699, category: 'Sports',
        images: carImages.lamborghini, rating: 5.0, totalReviews: 41,
        description: 'Italian fury distilled — 610hp V10 soundtrack you\'ll never forget.',
        specs: { seats: 2, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 631, topSpeed: 325 },
        color: '#f59e0b', isAvailable: true,
    },
    {
        name: 'Lamborghini Urus Performante', brand: 'Lamborghini', pricePerDay: 599, category: 'SUV',
        images: carImages.lamborghini, rating: 4.9, totalReviews: 36,
        description: 'The world\'s most powerful series production SUV.',
        specs: { seats: 5, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 666, topSpeed: 306 },
        color: '#92400e', isAvailable: true,
    },
    {
        name: 'Ferrari F8 Tributo', brand: 'Ferrari', pricePerDay: 799, category: 'Sports',
        images: carImages.ferrari, rating: 5.0, totalReviews: 29,
        description: 'A tribute to the most powerful V8 in Ferrari history.',
        specs: { seats: 2, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 720, topSpeed: 340 },
        color: '#dc2626', isAvailable: true,
    },
    {
        name: 'Ferrari Roma', brand: 'Ferrari', pricePerDay: 749, category: 'Luxury',
        images: carImages.ferrari, rating: 4.9, totalReviews: 23,
        description: 'La Dolce Vita reimagined — beautiful, fast, and utterly Italian.',
        specs: { seats: 4, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 612, topSpeed: 320 },
        color: '#7f1d1d', isAvailable: false,
    },
    {
        name: 'Honda Civic Type R', brand: 'Honda', pricePerDay: 139, category: 'Sports',
        images: carImages.honda, rating: 4.6, totalReviews: 184,
        description: 'Hot hatch royalty — track-bred performance meets daily usability.',
        specs: { seats: 4, transmission: 'Manual', fuel: 'Petrol', year: 2024, horsepower: 315, topSpeed: 275 },
        color: '#dc2626', isAvailable: true,
    },
    {
        name: 'Ford Mustang Shelby GT500', brand: 'Ford', pricePerDay: 249, category: 'Sports',
        images: carImages.ford, rating: 4.7, totalReviews: 127,
        description: 'American muscle at its most extreme — 760 supercharged horsepower.',
        specs: { seats: 4, transmission: 'Manual', fuel: 'Petrol', year: 2024, horsepower: 760, topSpeed: 290 },
        color: '#1e3a5f', isAvailable: true,
    },
    {
        name: 'Ford F-150 Raptor R', brand: 'Ford', pricePerDay: 189, category: 'Truck',
        images: carImages.ford, rating: 4.6, totalReviews: 98,
        description: 'The most capable F-150 Raptor ever — built for desert domination.',
        specs: { seats: 6, transmission: 'Automatic', fuel: 'Petrol', year: 2024, horsepower: 700, topSpeed: 190 },
        color: '#374151', isAvailable: true,
    },
];
async function seed() {
    console.log('🚀 Connecting to MongoDB...');
    await mongoose_1.default.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');
    const db = mongoose_1.default.connection;
    await db.collection('cars').deleteMany({});
    await db.collection('users').deleteMany({});
    console.log('🗑️  Cleared existing cars and users\n');
    const hashedPassword = await bcrypt.hash('Admin@123', 12);
    await db.collection('users').insertOne({
        name: 'Admin',
        email: 'admin@driveelite.com',
        password: hashedPassword,
        isVerified: true,
        role: 'admin',
        wishlist: [],
        otp: null,
        otpExpiry: null,
        createdAt: new Date(),
        updatedAt: new Date(),
    });
    console.log('👤 Admin user created: admin@driveelite.com / Admin@123\n');
    const userPassword = await bcrypt.hash('User@123', 12);
    await db.collection('users').insertOne({
        name: 'John Doe',
        email: 'user@driveelite.com',
        password: userPassword,
        isVerified: true,
        role: 'user',
        wishlist: [],
        otp: null,
        otpExpiry: null,
        createdAt: new Date(),
        updatedAt: new Date(),
    });
    console.log('👤 Demo user created: user@driveelite.com / User@123\n');
    const carsToInsert = cars.map(car => ({
        ...car,
        totalBookings: Math.floor(Math.random() * 50),
        createdAt: new Date(),
        updatedAt: new Date(),
    }));
    await db.collection('cars').insertMany(carsToInsert);
    console.log(`🚗 Inserted ${carsToInsert.length} cars successfully!\n`);
    console.log('✅ Seed complete!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔑 Admin: admin@driveelite.com / Admin@123');
    console.log('👤 User:  user@driveelite.com  / User@123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    await mongoose_1.default.disconnect();
    process.exit(0);
}
seed().catch(err => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map