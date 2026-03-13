# 🌿 EcoVoyage — Smart Sustainable Tourism Platform

A full-stack tourism web application with **blockchain-verified reviews**, **token rewards**, **eco monitoring**, and a **complete admin dashboard**.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + React Router |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcrypt |
| Blockchain | Simulated SHA-256 hash ledger |
| Styling | Custom CSS design system |

---

## 📁 Project Structure

```
stc-app/
├── client/          ← React frontend (Vite)
│   └── src/
│       ├── pages/   ← All page components
│       ├── components/ ← Reusable UI components
│       ├── services/   ← API calls
│       ├── context/    ← Auth context
│       └── utils/      ← Helpers & utilities
│
└── server/          ← Node.js + Express backend
    ├── controllers/ ← Business logic
    ├── models/      ← MongoDB schemas
    ├── routes/      ← API endpoints
    ├── middleware/  ← Auth + admin guards
    ├── blockchain/  ← Blockchain service
    ├── rewards/     ← Token reward logic
    └── config/      ← DB config
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local) or MongoDB Atlas URI

---

### 1. Clone & Install Dependencies

```bash
# Backend
cd stc-app/server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure Environment

```bash
cd stc-app/server
cp .env.example .env
# Edit .env with your MongoDB URI
```

`.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/stc-tourism
JWT_SECRET=stc_super_secret_jwt_key_2026
ADMIN_EMAIL=admin@tourism.com
ADMIN_PASSWORD=Admin@1234
```

### 3. Seed Sample Data (Optional)

```bash
cd server
node seeder.js
```

This creates:
- Admin account: `admin@tourism.com` / `Admin@1234`
- Sample user: `priya@example.com` / `user1234`
- 6 tourism places with environment data

### 4. Start the App

```bash
# Terminal 1 — Start backend
cd stc-app/server
npm run dev   # or: npm start

# Terminal 2 — Start frontend
cd stc-app/client
npm run dev
```

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

---

## 🔐 User Roles

### Admin
- Email: `admin@tourism.com`
- Password: `Admin@1234`
- **Can:** Add/Edit/Delete places · Approve/Reject bookings · View all transactions · Monitor eco data · View blockchain ledger

### Regular User
- Register via `/signup`
- **Can:** Browse places · Search by city/state/name · Book destinations · Earn tokens · Submit blockchain reviews · View booking history

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | User registration |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/admin-login` | Admin login |
| GET | `/api/auth/me` | Get current user |

### Tourism
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tourism` | Get all places |
| GET | `/api/tourism/:id` | Get place by ID |
| GET | `/api/tourism/search?q=&city=&state=&category=` | Search places |
| POST | `/api/tourism` | Add place (Admin) |
| PUT | `/api/tourism/:id` | Update place (Admin) |
| DELETE | `/api/tourism/:id` | Remove place (Admin) |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings/user` | Get user bookings |
| GET | `/api/bookings/admin` | All bookings (Admin) |
| PATCH | `/api/bookings/:id/approve` | Approve/Reject (Admin) |

### Reviews (Blockchain)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews` | Submit blockchain review |
| GET | `/api/reviews/:place_id` | Get place reviews |
| GET | `/api/reviews/blockchain` | Full blockchain ledger |

### Tokens
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tokens/balance` | Get token balance |
| GET | `/api/tokens/history` | Token transaction history |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/transactions` | All transactions |
| GET | `/api/admin/stats` | Platform statistics |

### Environment
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/environment` | All eco data |
| GET | `/api/environment/:place_id` | Place eco data |
| POST | `/api/environment` | Add eco data (Admin) |

---

## 🪙 Token Reward System

```
User books a place → Booking status: Pending
Admin approves → Status: Approved
Server automatically awards: +10 tokens to user
Token balance updates in real-time
```

Tokens are tracked in the user's profile and shown in the navbar.

---

## ⛓️ Blockchain Review System

Each review submission:
1. Creates a SHA-256 hash of `{ user_id, place_id, rating, comment, timestamp, nonce }`
2. Assigns a simulated block number
3. Stores the hash permanently in MongoDB
4. The hash is immutable — any change to the review would produce a different hash

The Blockchain Ledger page shows all hashes in a visual chain format.

---

## 🌿 Environmental Monitoring

Each tourism place can have real-time environmental metrics:
- **AQI** (Air Quality Index)
- **Temperature** (°C)
- **Humidity** (%)
- **CO₂ Level** (ppm)
- **Noise Level** (dB)
- **Crowd Density** (Low/Moderate/High)

Admin can update these via the dashboard. Status is color-coded: 🟢 Excellent · 🟡 Good · 🟠 Moderate · 🔴 Poor

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#0A3D62` (Deep Navy) |
| Secondary | `#1ABC9C` (Teal Green) |
| Accent | `#F39C12` (Amber) |
| Text | `#2C3E50` (Dark Charcoal) |
| Display Font | DM Serif Display |
| Body Font | Outfit |
| Mono Font | JetBrains Mono |

---

## 📝 Notes

- The admin account is auto-seeded on first server start
- Blockchain hashing is simulated using Node.js `crypto` module (SHA-256)
- In production, replace with a real Ethereum smart contract via Web3.js or ethers.js
- The `server/ai/` folder is reserved for future AI recommendation module
