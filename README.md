# 🌿 FOOD CONNECT – Surplus Food Redistribution Platform

> **"Share Food. Reduce Waste. Feed Communities."**

A full-stack, production-style web application bridging commercial & domestic food donors (restaurants, hotels, banquet halls, supermarkets, households) with verified recipient organizations (NGOs, orphanages, old age shelters, community kitchens) to safely redistribute surplus edible food and prevent landfill waste across Tamil Nadu.

---

## 📌 Project Objectives & Problem Statement

### Problem
Millions of kilograms of perfectly edible, freshly prepared meals and produce are discarded daily from banquets, restaurants, and retail outlets due to a lack of immediate coordination channels with nearby charities. Concurrently, orphanages and shelters struggle with rising grocery expenses to feed vulnerable communities.

### Solution
**FOOD CONNECT** provides an automated, transparent, and algorithmic platform to:
1. **Divert Surplus Food:** Allow donors to list surplus meals in under 60 seconds with strict preparation timestamps, expiry timers, and hygiene guidelines.
2. **Smart Algorithmic Matching:** Calculate an explainable **Compatibility Score (0–100%)** combining geographical distance, category demand, quantity capacity, and expiry urgency.
3. **End-to-End Fulfillment:** Manage claims, instant donor approvals, scheduled collection windows, and pickup verification handoffs.
4. **Impact Auditing:** Track kilograms of food rescued, meals delivered, and landfill CO₂ emissions prevented.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18/19, Vite, React Router DOM, Axios, Chart.js, React-ChartJS-2, Lucide React, Canvas-Confetti, Custom Responsive Design System |
| **Backend** | Node.js, Express.js (v5), RESTful APIs, Multer (image uploads), CORS, dotenv |
| **Database** | MongoDB, Mongoose ODM (with performance indexing on email, category, status, city, expiry) |
| **Security & Auth** | JSON Web Tokens (JWT), bcryptjs (salted hashing), Role-Based Access Control (RBAC), Protected Routes |
| **Development** | VS Code, Postman, MongoDB Compass, Git |

---

## 🏗️ System Architecture & Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Donor as 🍲 Food Donor (Hotel/Restaurant)
    participant Platform as 🌿 FOOD CONNECT Engine
    actor Recipient as 🤝 Recipient (NGO / Orphanage)
    actor Admin as 👑 System Administrator

    Donor->>Platform: Post Surplus Food (Quantity, Expiry, Window, Image)
    Platform->>Platform: Compute Smart Match Scores (Distance, Demand, Urgency)
    Recipient->>Platform: Browse & Search Matched Food (e.g. 92% Match)
    Recipient->>Platform: Submit Claim Request (Quantity, Beneficiary Note)
    Platform-->>Donor: Instant In-App Notification ("New Claim Received")
    Donor->>Platform: Approve Claim Request
    Platform->>Platform: Generate Scheduled Pickup & Verification Code
    Platform-->>Recipient: Notification ("Claim Approved! Pickup Scheduled")
    Recipient->>Donor: Arrive for Pickup with Verification Code
    Donor->>Platform: Confirm Handoff / Complete Collection
    Platform->>Platform: Log Impact (Meals +35, Kg Saved +15kg, CO2 Offset)
    Admin->>Platform: Audit Reports & Verify Partner Entities
```

---

## 📂 Project Folder Structure

```
c:\MINI-PROJECT/
├── backend/
│   ├── config/
│   │   └── db.js                 # Centralized MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, Profile & JWT
│   │   ├── userController.js     # User profile updates & stats
│   │   ├── donationController.js # Food CRUD, filtering, search & match scoring
│   │   ├── requestController.js  # Recipient claims & donor approvals
│   │   ├── pickupController.js   # Pickup scheduling & completion
│   │   ├── adminController.js    # System oversight & analytics stats
│   │   └── notificationController.js # In-app alerts & read states
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT extraction & user hydration
│   │   ├── roleMiddleware.js     # RBAC (requireDonor, requireRecipient, requireAdmin)
│   │   ├── uploadMiddleware.js   # Multer disk storage (JPG, PNG, WEBP)
│   │   └── errorMiddleware.js    # Global JSON error response handler
│   ├── models/
│   │   ├── User.js               # Donor, Recipient & Admin accounts
│   │   ├── Donation.js           # Food surplus listings
│   │   ├── Request.js            # Food claims
│   │   ├── Pickup.js             # Collection schedules & handoff codes
│   │   └── Notification.js       # In-app user notifications
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── donationRoutes.js
│   │   ├── requestRoutes.js
│   │   ├── pickupRoutes.js
│   │   ├── adminRoutes.js
│   │   └── notificationRoutes.js
│   ├── seed/
│   │   └── seedData.js           # Realistic Tamil Nadu demo seed script
│   ├── uploads/                  # Uploaded food photo files
│   ├── test_api.js               # Automated 10-phase test suite
│   ├── .env
│   ├── server.js                 # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Role navigation, live alert bell, mobile drawer
│   │   │   ├── Footer.jsx        # Hubs, mission, helpline & credits
│   │   │   ├── ProtectedRoute.jsx# Role-based route guard
│   │   │   ├── FoodCard.jsx      # Surplus card with timer & match score
│   │   │   ├── DonationCard.jsx  # Donor inventory card
│   │   │   ├── MatchScoreBadge.jsx # Explainable score pill & popup
│   │   │   ├── Loading.jsx       # Animated spinner
│   │   │   └── Toast.jsx         # Global feedback alerts
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # Persistent JWT authentication
│   │   │   └── NotificationContext.jsx # Alert polling & toast triggers
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Hero, live impact, food preview, workflow
│   │   │   ├── About.jsx         # Mission, UN SDGs, food safety rules
│   │   │   ├── Login.jsx         # Auth + 1-Click Demo Login presets
│   │   │   ├── Register.jsx      # Multi-role interactive signup
│   │   │   ├── DonorDashboard.jsx# Metrics, category doughnut, monthly bar chart
│   │   │   ├── CreateDonation.jsx# Form with photo upload & validation
│   │   │   ├── MyDonations.jsx   # Inventory management & edit modal
│   │   │   ├── ManageRequests.jsx# Claim approvals & rejections
│   │   │   ├── RecipientDashboard.jsx # Recommendations & claim tracker
│   │   │   ├── AvailableFood.jsx # Catalog with search, filters & sort
│   │   │   ├── DonationDetails.jsx # Details, safety check & Request Modal
│   │   │   ├── RecipientRequests.jsx # Active claims status
│   │   │   ├── PickupSchedule.jsx# Pickup timeline & confetti complete
│   │   │   ├── AdminDashboard.jsx# Analytics, impact counters & shortcuts
│   │   │   ├── AdminUsers.jsx    # User directory & verify toggles
│   │   │   ├── AdminDonations.jsx# Food moderation
│   │   │   ├── AdminRequests.jsx # Master claims audit
│   │   │   ├── AdminReports.jsx  # Printable ESG impact audit report
│   │   │   ├── Profile.jsx       # Settings & password change
│   │   │   └── NotFound.jsx      # 404 fallback
│   │   ├── services/             # Axios API services
│   │   ├── App.jsx               # Master React routing
│   │   ├── main.jsx
│   │   └── index.css             # Emerald & Harvest Orange Design System
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🔑 Demo Login Credentials

All demo accounts use the standard password: `password123`

| Role | Entity / Name | Email | City |
| :--- | :--- | :--- | :--- |
| 👑 **ADMIN** | Admin Moderator | `admin@foodconnect.org` | Coimbatore HQ |
| 🍲 **DONOR 1** | Sree Annapoorna Restaurant | `annapoorna@gmail.com` | Coimbatore |
| 🏨 **DONOR 2** | Grand Palace Hotel & Banquets | `grandpalace@gmail.com` | Chennai |
| 🛒 **DONOR 3** | FreshMart Supermarket | `freshmart@gmail.com` | Tiruppur |
| 👶 **RECIPIENT 1** | Anbu Illam Children's Home | `anbuillam@gmail.com` | Coimbatore |
| 🤝 **RECIPIENT 2** | Karunai Social Welfare Trust | `karunai@gmail.com` | Salem |
| 🥣 **RECIPIENT 3** | Hope Community Kitchen | `hopekitchen@gmail.com` | Erode |

*(Note: The Login screen includes 1-Click Demo buttons to instantly prefill these credentials without typing.)*

---

## ⚡ Installation & Execution Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) running locally on port `27017` (or MongoDB Atlas URI)

---

### Step 1: Clone or Navigate to Directory
```bash
cd c:\MINI-PROJECT
```

---

### Step 2: Backend Setup & Seeding

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Seed Realistic Tamil Nadu Sample Data
npm run seed

# 4. Start Backend Server
npm start
# Server will listen on http://localhost:5000
```

---

### Step 3: Frontend Setup

```bash
# Open a new terminal
cd c:\MINI-PROJECT\frontend

# 1. Install dependencies
npm install

# 2. Start Vite Dev Server
npm run dev
# Frontend will be live at http://localhost:3000
```

---

## 📡 API Reference Overview

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/register` — Register Donor or Recipient
- `POST /api/auth/login` — Sign in and receive JWT token
- `GET /api/auth/me` — Retrieve current authenticated user session

### 🍲 Food Donations (`/api/donations`)
- `GET /api/donations` — Browse available surplus food with search, category, city, urgency filters & dynamic smart matching scores
- `GET /api/donations/:id` — View single food details and compatibility breakdown
- `POST /api/donations` — Create new food donation (Donor auth + Multer image)
- `GET /api/donations/my` — Get logged-in donor's listed donations
- `PUT /api/donations/:id` — Update listing details
- `DELETE /api/donations/:id` — Delete donation record
- `PUT /api/donations/:id/status` — Update status (`available`, `completed`, `expired`, etc.)

### 🤝 Food Requests (`/api/requests`)
- `POST /api/requests` — Recipient claims food item
- `GET /api/requests/my` — Recipient tracks their claims
- `GET /api/requests/received` — Donor views incoming requests for their food
- `PUT /api/requests/:id/approve` — Donor approves request (automatically schedules pickup)
- `PUT /api/requests/:id/reject` — Donor rejects request with feedback note
- `PUT /api/requests/:id/cancel` — Recipient cancels claim

### 🚚 Pickup Coordination (`/api/pickups`)
- `POST /api/pickups` — Schedule / customize pickup slot
- `GET /api/pickups/my` — View user's pickups (donor and recipient)
- `PUT /api/pickups/:id/complete` — Mark collection finished & log impact

### 👑 Platform Administration (`/api/admin`)
- `GET /api/admin/statistics` — Real-time analytics, monthly trends & impact counters
- `GET /api/admin/users` — User directory with search & role filters
- `PUT /api/admin/users/:id/verify` — Toggle user verification badge
- `DELETE /api/admin/users/:id` — Delete user account
- `GET /api/admin/donations` — All platform donations audit
- `GET /api/admin/requests` — All redistribution claims audit

### 🔔 Notifications (`/api/notifications`)
- `GET /api/notifications` — Fetch user alerts and unread badge count
- `PUT /api/notifications/read-all` — Mark all alerts as read
- `PUT /api/notifications/:id/read` — Mark single alert read

---

## 🧮 Explainable Smart Matching Algorithm

The platform features an algorithmic score engine ($0 - 100\%$) based on:
1. **Geographical Distance (30 pts max):** Computes haversine proximity between donor kitchen and recipient shelter ($<15\text{ km} \rightarrow 28\text{ pts}$).
2. **Category Demand (25 pts max):** Cooked Food, Bakery, and Packaged Food have highest priority for immediate consumption.
3. **Quantity Capacity (20 pts max):** Matches batch sizes with typical NGO beneficiary capacity ($10 - 250\text{ meals} \rightarrow 20\text{ pts}$).
4. **Expiry Urgency (25 pts max):** Food with $<6\text{ hours}$ remaining receives high rescue priority.

$$\text{Match Score} = \text{Distance Score} + \text{Category Score} + \text{Quantity Score} + \text{Urgency Score}$$

---

## 🧪 Automated Testing

To run the automated 10-phase integration test suite:
```bash
cd backend
node test_api.js
```
The test suite verifies:
- Backend Health Status
- Multi-Role Authentication (Donor, Recipient, Admin)
- Proximity & Compatibility Match Scoring
- Food Listing Creation
- Recipient Claiming
- Donor One-Click Approval
- Pickup Scheduling & Verification Code Handoff
- Pickup Completion & Landfill Impact Logging
- In-App Alert Notifications Delivery

---

## 🛡️ Security Best Practices
- **Password Security:** Salted `bcryptjs` hashing (10 rounds).
- **Session Tokens:** Signed JWT tokens with 30-day expiration.
- **Access Control:** Multi-tier Express role-based authorization middleware (`requireDonor`, `requireRecipient`, `requireAdmin`).
- **File Validation:** Multer mime-type inspection (JPG, PNG, WEBP only) with 5MB payload restrictions.
- **Input Sanitization:** Regex indexing, Mongoose schema type validation, and parameterized queries.

---

## 🏆 Project Demonstration Guidelines (MCA / Viva)

When presenting this project:
1. **Landing Page:** Showcase live impact counters, surplus food preview cards, and the 5-step workflow.
2. **Demo Logins:** Use the 1-Click Demo buttons on the Login page to demonstrate all 3 personas:
   - **Donor:** Post new food with image, view category doughnut chart, and approve incoming requests.
   - **Recipient:** Browse catalog, inspect explainable **Match Score breakdown popup**, and request meals.
   - **Admin:** View live platform analytics, verify unverified users, and open the printable **ESG Impact Report**.
3. **Redistribution Cycle:** Complete a full claim $\rightarrow$ approval $\rightarrow$ pickup flow and celebrate with the confetti completion effect!

---

## 📄 License
This project is built for educational, non-profit, and academic demonstration purposes.
Developed with ❤️ to eliminate food waste and fight hunger.
