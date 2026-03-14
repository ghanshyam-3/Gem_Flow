# Diamond Management System 💎

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-blue)
![Nodejs](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)

A comprehensive, enterprise-grade MERN stack application designed for managing diamond inventory, tracking polishing operations, and powering a direct-to-consumer digital marketplace. Provides robust role-based access control, detailed lifecycle tracking, and an interactive analytics dashboard.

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
- **Consumer Portal**: A sleek, beautifully designed interface for public buyers to browse available polished diamonds.
- **Advanced Filtering**: Rapid filtering logic by color, clarity, price range, and carat.
- **Detail Pages**: Professional presentation views for high-intent buyers.

---

## 💻 Tech Stack

| Component | Technologies Used |
|-----------|-------------------|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router, React Query, Recharts, React Hook Form |
| **Backend** | Node.js, Express.js, JWT (JSON Web Tokens), bcryptjs, QR Code Generator |
| **Database** | MongoDB, Mongoose ODM |
| **Architecture** | RESTful API, Container-Ready, MVC-inspired |

---

## 📂 Professional Project Structure

```text
diamond-management-system/
├── backend/                  # Node.js / Express backend
│   ├── src/                  # Core application source code
│   │   ├── middleware/       # JWT Auth and validation logic
│   │   ├── models/           # Mongoose schemas (User, Diamond, PolishingRecord)
│   │   ├── routes/           # RESTful API endpoints
│   │   └── server.js         # Application entry point
│   ├── database/             # Database architecture and scripts
│   │   └── scripts/          # Seeding scripts for demo data setup
│   ├── package.json          # Backend dependencies
│   └── .env                  # Environment configurations
├── frontend/                 # React 18 / Vite frontend
│   ├── src/                  # UI source code
│   │   ├── components/       # Reusable React components (UI library)
│   │   ├── pages/            # View layer (Dashboards, Forms, Marketplace)
│   │   ├── contexts/         # React Context (Auth State Management)
│   │   ├── services/         # API integration layer
│   │   └── hooks/            # Custom React Hooks
│   ├── package.json          # Frontend dependencies
│   └── tailwind.config.js    # Styling design system
└── README.md                 # Project documentation (You are here!)
```

---

## 🚀 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on `localhost:27017` or a MongoDB Atlas URI)
- `npm` or `yarn`

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/diamond-management-system.git
cd diamond-management-system
```

### 2. Backend Setup
```bash
cd backend
npm install

# Configure Environment Variables
# Copy `.env.example` to `.env` or create `.env` manually:
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/diamond_management" >> .env
echo "JWT_SECRET=your_super_secret_key_here" >> .env
echo "NODE_ENV=development" >> .env

# Optional: Seed the database with demo accounts and sample diamonds
npm run seed

# Start the server
npm run dev
```

### 3. Frontend Setup
Open a new terminal window/tab:
```bash
cd frontend
npm install

# Start the frontend dev server
npm run dev
```

### 4. Access the Application
- **Frontend / UI**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

**Demo Credentials (If DB Seeded):**
- **Owner**: `owner@demo.com` / `password123`
- **Manager**: `manager@demo.com` / `password123`
- **Employee**: `employee1@demo.com` / `password123`

---

## 📸 Screenshots
*(Add high-quality screenshots of your dashboard, marketplace, and login portals here to impress reviewers.)*

1. **Analytics Dashboard** -> `![Dashboard](link-to-image)`
2. **Public Marketplace** -> `![Marketplace](link-to-image)`
3. **Manager Assignment Workflow** -> `![Workflow](link-to-image)`

---

## 🔮 Future Improvements
- **Payment Gateway Integration**: Integrating Stripe to handle direct marketplace purchases.
- **WebSockets**: Implementing `Socket.io` for real-time notifications when a manager assigns a task.
- **AWS S3**: Cloud storage integration for high-definition 360° videos of the diamonds.
- **Dockerization**: Adding highly optimized `Dockerfile`s and standardizing deployment via `docker-compose`.

---

## 👨‍💻 Author
**Ghanshyam** 
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourusername)

*If you found this project interesting, consider leaving a ⭐ on the repository!*
