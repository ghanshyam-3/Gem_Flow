# Diamond Management System 💎

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-blue)
![Nodejs](https://img.shields.io/badge/Node.js-Express-green)
![MySQL](https://img.shields.io/badge/Database-MySQL-blue)
![Sequelize](https://img.shields.io/badge/ORM-Sequelize-blue)

A comprehensive, enterprise-grade full-stack application designed for managing diamond inventory, tracking polishing operations, and powering a direct-to-consumer digital marketplace. Includes role-based access control, detailed lifecycle tracking, optimized MySQL relational database backend via Sequelize ORM, and an interactive analytics dashboard.

---

## 🌟 Key Features

### 🔐 Role-Based Access Control (RBAC)
- **Owner**: Full system access, high-level analytics, complete diamond management (approval, marketplace listing).
- **Manager**: Workflow oversight, employee assignment management, and daily polishing operations control.
- **Employee**: Individual work tracking, polishing task management, and private earnings monitoring.

### 💎 Advanced Diamond Management
- **End-to-End Lifecycle Tracking**: Monitors diamonds from internal stock to polishing, and finally to the public marketplace.
- **QR Code Integration**: Automated QR code generation for physically tracking each diamond easily.
- **Granular Spec Tracking**: Captures deep details (carat, color, clarity, origin).

### 🏭 Polishing Operations Workflow
- **Assignment System**: Fluid system for managers to assign raw diamonds to specific polishers.
- **Performance & Earnings Tracking**: Per-polish pricing architecture to calculate employee earnings automatically.
- **Historical Analysis**: Work history logs and performance analytics for internal reviews.

### 📊 Business Analytics Dashboard
- **Real-Time Metrics**: Visualizations for business performance and diamond status distribution.
- **KPI Tracking**: Monthly trends, completion rates, and clear marketplace revenue tracking.
- **Employee Leaderboards**: Performance rankings to encourage productivity.

### 🛒 Public Diamond Marketplace
- **Consumer Portal**: A sleek interface for buyers to browse available polished diamonds.
- **Advanced Filtering**: Rapid filtering logic by color, clarity, price range, and carat.
- **Detail Pages**: Professional presentation views for high-intent buyers.

---

## 💻 Tech Stack

| Component | Technologies Used |
|-----------|-------------------|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router, React Query, Recharts, React Hook Form |
| **Backend** | Node.js, Express.js, JWT (JSON Web Tokens), bcryptjs, QR Code Generator |
| **Database** | MySQL 8.0+, Sequelize ORM |
| **Architecture** | RESTful API, Relational Database, MVC-inspired |

---

## 📂 Professional Project Structure

```text
diamond-management-system/
├── backend/                  # Node.js / Express backend
│   ├── config/               # Database configuration (Sequelize / MySQL)
│   ├── middleware/           # JWT Auth and validation logic
│   ├── models/               # Sequelize models (User, Diamond, PolishingRecord)
│   ├── routes/               # RESTful API endpoints
│   ├── scripts/              # Database seed & Mongo-to-MySQL migration scripts
│   ├── server.js             # Application entry point
│   ├── package.json          # Backend dependencies
│   └── .env                  # Environment configurations
├── frontend/                 # React 18 / Vite frontend
│   ├── src/                  # UI source code
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # View layer (Dashboards, Forms, Marketplace)
│   │   ├── contexts/         # React Context (Auth State Management)
│   │   ├── services/         # API integration layer
│   │   └── hooks/            # Custom React Hooks
│   ├── package.json          # Frontend dependencies
│   └── tailwind.config.js    # Styling design system
└── README.md                 # Project documentation
```

---

## 🚀 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0 or higher)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) (v8.0 or higher running on `localhost:3306`)
- `npm` or `yarn`

---

### 1. Database Setup

Create the MySQL database named `diamond_management`:

```sql
CREATE DATABASE diamond_management;
```

---

### 2. Backend Setup

```bash
cd backend
npm install

# Configure Environment Variables in backend/.env:
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=diamond_management
DB_USER=root
DB_PASSWORD=
DB_DIALECT=mysql
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development

# Seed the MySQL database with demo accounts and sample diamonds:
node scripts/seed-database.js

# Optional: Migrate existing data from MongoDB to MySQL:
node scripts/migrate-from-mongo.js

# Start the server:
npm run dev
```

---

### 3. Frontend Setup

Open a new terminal window/tab:
```bash
cd frontend
npm install

# Start the frontend dev server:
npm run dev
```

---

### 4. Access the Application

- **Frontend / UI**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

**Demo Credentials (If DB Seeded):**
- **Owner**: `owner@demo.com` / `password123`
- **Manager**: `manager@demo.com` / `password123`
- **Employee 1**: `employee1@demo.com` / `password123`
- **Employee 2**: `employee2@demo.com` / `password123`

---

## 👨‍💻 Author
**Ghanshyam**
