const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Flight = require('./models/Flight');

dotenv.config();

const flights = [
  {
    flightNumber: 'AI203',
    airline: 'Air India',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/Air_India_Logo.svg/200px-Air_India_Logo.svg.png',
    source: 'Mumbai',
    sourceCode: 'BOM',
    destination: 'Delhi',
    destinationCode: 'DEL',
    departureTime: '06:00',
    arrivalTime: '08:15',
    duration: '2h 15m',
    price: 4500,
    totalSeats: 180,
    availableSeats: 145,
    class: 'Economy',
    amenities: ['Meal', 'USB Charging', 'Entertainment']
  },
  {
    flightNumber: '6E512',
    airline: 'IndiGo',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IndiGo_Airlines_logo.svg/200px-IndiGo_Airlines_logo.svg.png',
    source: 'Delhi',
    sourceCode: 'DEL',
    destination: 'Bangalore',
    destinationCode: 'BLR',
    departureTime: '09:30',
    arrivalTime: '12:00',
    duration: '2h 30m',
    price: 3800,
    totalSeats: 186,
    availableSeats: 120,
    class: 'Economy',
    amenities: ['Snacks', 'USB Charging']
  },
  {
    flightNumber: 'SG101',
    airline: 'SpiceJet',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/SpiceJet_logo.svg/200px-SpiceJet_logo.svg.png',
    source: 'Bangalore',
    sourceCode: 'BLR',
    destination: 'Chennai',
    destinationCode: 'MAA',
    departureTime: '13:00',
    arrivalTime: '14:15',
    duration: '1h 15m',
    price: 2200,
    totalSeats: 148,
    availableSeats: 89,
    class: 'Economy',
    amenities: ['Snacks']
  },
  {
    flightNumber: 'UK865',
    airline: 'Vistara',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/Vistara_Logo.svg/200px-Vistara_Logo.svg.png',
    source: 'Mumbai',
    sourceCode: 'BOM',
    destination: 'Kolkata',
    destinationCode: 'CCU',
    departureTime: '07:45',
    arrivalTime: '10:30',
    duration: '2h 45m',
    price: 5200,
    totalSeats: 168,
    availableSeats: 60,
    class: 'Business',
    amenities: ['Full Meal', 'Lounge Access', 'Entertainment', 'USB Charging', 'Extra Baggage']
  },
  {
    flightNumber: 'AI505',
    airline: 'Air India',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/Air_India_Logo.svg/200px-Air_India_Logo.svg.png',
    source: 'Delhi',
    sourceCode: 'DEL',
    destination: 'Hyderabad',
    destinationCode: 'HYD',
    departureTime: '11:00',
    arrivalTime: '13:15',
    duration: '2h 15m',
    price: 4100,
    totalSeats: 180,
    availableSeats: 95,
    class: 'Economy',
    amenities: ['Meal', 'Entertainment']
  },
  {
    flightNumber: '6E310',
    airline: 'IndiGo',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IndiGo_Airlines_logo.svg/200px-IndiGo_Airlines_logo.svg.png',
    source: 'Chennai',
    sourceCode: 'MAA',
    destination: 'Mumbai',
    destinationCode: 'BOM',
    departureTime: '15:30',
    arrivalTime: '17:45',
    duration: '2h 15m',
    price: 3500,
    totalSeats: 186,
    availableSeats: 132,
    class: 'Economy',
    amenities: ['Snacks', 'USB Charging']
  },
  {
    flightNumber: 'G8456',
    airline: 'Go First',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/37/Go_First_logo.svg/200px-Go_First_logo.svg.png',
    source: 'Kolkata',
    sourceCode: 'CCU',
    destination: 'Delhi',
    destinationCode: 'DEL',
    departureTime: '16:00',
    arrivalTime: '18:30',
    duration: '2h 30m',
    price: 3200,
    totalSeats: 144,
    availableSeats: 78,
    class: 'Economy',
    amenities: ['Snacks']
  },
  {
    flightNumber: 'UK110',
    airline: 'Vistara',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/Vistara_Logo.svg/200px-Vistara_Logo.svg.png',
    source: 'Hyderabad',
    sourceCode: 'HYD',
    destination: 'Mumbai',
    destinationCode: 'BOM',
    departureTime: '19:00',
    arrivalTime: '21:00',
    duration: '2h 00m',
    price: 6800,
    totalSeats: 168,
    availableSeats: 35,
    class: 'First Class',
    amenities: ['Gourmet Meal', 'Lounge Access', 'Flat Bed', 'Premium Entertainment', 'Dedicated Service']
  },
  {
    flightNumber: 'SG220',
    airline: 'SpiceJet',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/SpiceJet_logo.svg/200px-SpiceJet_logo.svg.png',
    source: 'Delhi',
    sourceCode: 'DEL',
    destination: 'Mumbai',
    destinationCode: 'BOM',
    departureTime: '20:30',
    arrivalTime: '22:45',
    duration: '2h 15m',
    price: 2800,
    totalSeats: 148,
    availableSeats: 110,
    class: 'Economy',
    amenities: ['Snacks', 'USB Charging']
  },
  {
    flightNumber: '6E888',
    airline: 'IndiGo',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IndiGo_Airlines_logo.svg/200px-IndiGo_Airlines_logo.svg.png',
    source: 'Mumbai',
    sourceCode: 'BOM',
    destination: 'Goa',
    destinationCode: 'GOI',
    departureTime: '08:00',
    arrivalTime: '09:15',
    duration: '1h 15m',
    price: 2500,
    totalSeats: 186,
    availableSeats: 155,
    class: 'Economy',
    amenities: ['Snacks']
  },
  {
    flightNumber: 'AI707',
    airline: 'Air India',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/Air_India_Logo.svg/200px-Air_India_Logo.svg.png',
    source: 'Bangalore',
    sourceCode: 'BLR',
    destination: 'Delhi',
    destinationCode: 'DEL',
    departureTime: '14:00',
    arrivalTime: '16:30',
    duration: '2h 30m',
    price: 4800,
    totalSeats: 180,
    availableSeats: 88,
    class: 'Economy',
    amenities: ['Meal', 'Entertainment', 'USB Charging']
  },
  {
    flightNumber: 'UK995',
    airline: 'Vistara',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/Vistara_Logo.svg/200px-Vistara_Logo.svg.png',
    source: 'Delhi',
    sourceCode: 'DEL',
    destination: 'Kolkata',
    destinationCode: 'CCU',
    departureTime: '17:00',
    arrivalTime: '19:30',
    duration: '2h 30m',
    price: 5500,
    totalSeats: 168,
    availableSeats: 42,
    class: 'Business',
    amenities: ['Full Meal', 'Lounge Access', 'Entertainment', 'Extra Baggage']
  }
];

const adminUser = {
  name: 'Admin User',
  email: 'admin@skybook.com',
  password: 'admin123',
  role: 'admin',
  phone: '9999999999'
};

const regularUser = {
  name: 'Test User',
  email: 'user@skybook.com',
  password: 'user123',
  role: 'user',
  phone: '8888888888'
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Flight.deleteMany({});

    const admin = await User.create(adminUser);
    const user = await User.create(regularUser);
    console.log('✅ Users created:', admin.email, user.email);

    await Flight.insertMany(flights);
    console.log(`✅ ${flights.length} flights seeded`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('📧 Admin: admin@skybook.com | Password: admin123');
    console.log('📧 User:  user@skybook.com  | Password: user123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
