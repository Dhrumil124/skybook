# ✈️ SkyBook – Smart Flight Booking & Management System

A full-stack web application simulating a real-world flight booking platform (similar to MakeMyTrip), built with **React.js**, **Node.js (Express)**, and **MongoDB**.

---

## 🚀 Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React.js, React Router, Axios, Bootstrap 5 |
| Backend    | Node.js, Express.js                  |
| Database   | MongoDB, Mongoose                    |
| Auth       | JWT (JSON Web Tokens), bcryptjs      |
| Styling    | Custom CSS + Bootstrap 5             |
| PDF        | jsPDF (client-side ticket download)  |

---

## 📁 Project Structure

```
skybook/
├── client/                    # React Frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Layout/
│       │   │   ├── Navbar.js
│       │   │   └── Footer.js
│       │   └── Flight/
│       │       ├── FlightCard.js
│       │       └── SearchForm.js
│       ├── context/
│       │   └── AuthContext.js     # JWT auth state management
│       ├── pages/
│       │   ├── Home.js
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── SearchResults.js
│       │   ├── BookingPage.js
│       │   ├── PaymentPage.js     # UPI / Card / Net Banking
│       │   ├── ConfirmationPage.js
│       │   ├── TicketPage.js      # Printable + PDF ticket
│       │   ├── MyBookings.js
│       │   ├── AdminDashboard.js
│       │   ├── AdminFlights.js    # CRUD flights
│       │   ├── AdminBookings.js
│       │   └── NotFound.js
│       ├── utils/
│       │   └── api.js             # Axios API calls
│       ├── App.js
│       ├── index.js
│       └── index.css
│
├── server/                    # Node.js Backend
│   ├── models/
│   │   ├── User.js
│   │   ├── Flight.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── flights.js
│   │   └── bookings.js
│   ├── middleware/
│   │   └── auth.js            # JWT protect + adminOnly
│   ├── index.js               # Express server entry
│   ├── seed.js                # Database seeder
│   └── .env
│
├── setup.bat                  # Windows setup script
├── setup.sh                   # Linux/Mac setup script
└── README.md
```

---

## ⚙️ Prerequisites

Before running the project, make sure you have:

- **Node.js** v16+ → https://nodejs.org
- **MongoDB** (local) → https://www.mongodb.com/try/download/community
- **npm** v8+ (comes with Node.js)

---

## 🛠️ Installation & Setup

### Step 1 – Clone or Extract the Project

```bash
cd skybook
```

### Step 2 – Install Dependencies

**Option A: Run the setup script**

Windows:
```bash
setup.bat
```

Linux/Mac:
```bash
chmod +x setup.sh
./setup.sh
```

**Option B: Manual install**

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Step 3 – Configure Environment

The `.env` file in `/server` is pre-configured:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skybook
JWT_SECRET=skybook_super_secret_jwt_key_2024
NODE_ENV=development
```

> ✅ No changes needed for local development.

### Step 4 – Start MongoDB

Make sure MongoDB is running locally:

```bash
# Windows (if installed as service, it may already be running)
# Or run: mongod

# Mac (using Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 5 – Seed the Database

Populate the database with 12 sample flights and 2 demo users:

```bash
cd server
npm run seed
```

You'll see:
```
✅ Users created: admin@skybook.com user@skybook.com
✅ 12 flights seeded
🎉 Database seeded successfully!
```

### Step 6 – Run the Application

Open **two separate terminals**:

**Terminal 1 – Backend:**
```bash
cd server
npm run dev
```
→ Server starts at **http://localhost:5000**

**Terminal 2 – Frontend:**
```bash
cd client
npm start
```
→ App opens at **http://localhost:3000**

---

## 🔐 Demo Credentials

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@skybook.com      | admin123  |
| User  | user@skybook.com       | user123   |

> You can also register a new user account from the Sign Up page.

---

## 🌟 Features

### 👤 User Authentication
- Register with name, email, phone, password
- JWT-based login with 7-day token expiry
- Passwords hashed with bcryptjs (12 salt rounds)
- Role-based access: `user` and `admin`

### ✈️ Flight Management
- 12 pre-seeded Indian domestic flights
- Airlines: Air India, IndiGo, SpiceJet, Vistara, Go First
- Flight details: number, route, timings, price, class, amenities
- Filter by airline, class; sort by price, departure, duration
- Admin can Add / Edit / Delete flights

### 🔍 Flight Search
- Search by Source, Destination, Date
- Live filtering and sorting
- Available seat count shown on each card

### 📋 Booking System
- Select number of passengers (1–9)
- Enter passenger details (name, age, gender)
- Auto-assigned seat numbers (A1, B3, etc.)
- Unique Booking ID generated (e.g., SKYA1B2C3D4)
- View booking history
- Cancel bookings (seats restored automatically)

### 💳 Payment Simulation
**UPI:**
- Enter UPI ID (e.g., name@okaxis)
- Show/hide QR code (SVG generated)
- "I have paid" confirmation button

**Card:**
- Visual card preview updates in real-time
- Detects Visa / MasterCard / RuPay / AmEx
- Validates card number, name, expiry, CVV

**Net Banking:**
- Dropdown with 10 major Indian banks
- Simulated redirect flow

### 🎫 Ticket Generation
- Full boarding pass layout after booking
- Print functionality (browser print)
- PDF download using jsPDF

### 🛠️ Admin Panel
- Dashboard: stats (flights, bookings, users, revenue)
- Manage Flights: Add, Edit, Delete with modal form
- Manage Bookings: View all, filter, cancel
- Booking detail modal

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint              | Description           | Access  |
|--------|-----------------------|-----------------------|---------|
| POST   | /api/auth/register    | Register new user     | Public  |
| POST   | /api/auth/login       | Login                 | Public  |
| GET    | /api/auth/me          | Get current user      | Auth    |
| GET    | /api/auth/users       | Get all users         | Admin   |

### Flights
| Method | Endpoint              | Description           | Access  |
|--------|-----------------------|-----------------------|---------|
| GET    | /api/flights          | Search/list flights   | Public  |
| GET    | /api/flights/all      | All flights (admin)   | Admin   |
| GET    | /api/flights/:id      | Get single flight     | Public  |
| POST   | /api/flights          | Add flight            | Admin   |
| PUT    | /api/flights/:id      | Update flight         | Admin   |
| DELETE | /api/flights/:id      | Delete flight         | Admin   |

### Bookings
| Method | Endpoint                  | Description           | Access  |
|--------|---------------------------|-----------------------|---------|
| POST   | /api/bookings             | Create booking        | Auth    |
| GET    | /api/bookings/my          | My bookings           | Auth    |
| GET    | /api/bookings/all         | All bookings          | Admin   |
| GET    | /api/bookings/:id         | Single booking        | Auth    |
| PUT    | /api/bookings/:id/cancel  | Cancel booking        | Auth    |

---

## 🗄️ Database Collections

### Users
```js
{ name, email, password (hashed), phone, role: 'user'|'admin' }
```

### Flights
```js
{ flightNumber, airline, airlineLogo, source, sourceCode,
  destination, destinationCode, departureTime, arrivalTime,
  duration, price, totalSeats, availableSeats, class, amenities, isActive }
```

### Bookings
```js
{ bookingId, user (ref), flight (ref), passengers[], travelDate,
  totalAmount, paymentMethod, paymentStatus, bookingStatus,
  contactEmail, contactPhone }
```

---

## 🏫 College Project Notes

This project demonstrates:
- **Full-Stack Development**: React frontend + Express backend + MongoDB database
- **Authentication**: JWT + bcrypt security best practices
- **REST API Design**: Proper HTTP methods, status codes, error handling
- **CRUD Operations**: Complete Create, Read, Update, Delete for flights & bookings
- **Role-Based Access Control**: User vs Admin routes
- **Real-World Workflow**: Search → Book → Pay → Ticket
- **Responsive Design**: Mobile-first Bootstrap + custom CSS
- **Component Architecture**: Reusable React components with Context API

> ⚠️ Payment functionality is fully simulated — no real transactions occur.

---

## 📞 Support

For issues running the project:
1. Ensure MongoDB is running
2. Check `.env` configuration
3. Run `npm run seed` to populate data
4. Ensure ports 3000 and 5000 are free

---

*Built with ❤️ for Full Stack Web Development – College Project*
