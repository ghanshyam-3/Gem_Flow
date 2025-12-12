# Diamond Management System

A comprehensive MERN stack application for managing diamond inventory, polishing operations, and marketplace sales.

## Features

### 🔐 Role-Based Access Control
- **Owner**: Full system access, analytics, diamond management
- **Manager**: Assignment management, polishing oversight
- **Employee**: Work tracking, earnings monitoring

### 💎 Diamond Managementgfg
- Complete diamond lifecycle tracking
- QR code generation for each diamond
- Status management (In Stock → Approved → Assigned → Done → Marketplace)
- Detailed diamond specifications (carat, color, clarity)

### 🏭 Polishing Operations
- Employee assignment system
- Per-polish pricing and earnings tracking
- Progress monitoring and completion management
- Work history and performance analytics

### 📊 Analytics Dashboard
- Business performance metrics
- Employee performance rankings
- Monthly trends and completion rates
- Marketplace revenue tracking

### 🛒 Public Marketplace
- Browse available diamonds
- Advanced filtering (color, clarity, price, carat)
- Detailed diamond information pages
- Professional presentation for buyers

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** authentication
- **bcryptjs** for password hashing
- **QR Code** generation

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React Query** for state management
- **Recharts** for analytics visualization
- **React Hook Form** for form handling

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd diamond-management-system
   \`\`\`

2. **Backend Setup**
   \`\`\`bash
   # Navigate to backend directory
   cd backend
   
   # Install backend dependencies
   npm install
   
   # Create .env file
   cp .env.example .env
   
   # Update environment variables in .env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/diamond_management
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   
   # Seed the database (optional)
   node scripts/seed-database.js
   
   # Start backend server
   npm run dev
   \`\`\`

3. **Frontend Setup**
   \`\`\`bash
   # Open new terminal and navigate to frontend directory
   cd frontend
   
   # Install frontend dependencies
   npm install
   
   # Start development server
   npm run dev
   \`\`\`

4. **Access the Application**
   - Frontend: http://localhost:5173 (Vite default)
   - Backend API: http://localhost:5000

### Demo Credentials

If you ran the seed script, you can use these demo accounts:

- **Owner**: owner@demo.com / password123
- **Manager**: manager@demo.com / password123
- **Employee**: employee1@demo.com / password123

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Diamonds
- `GET /api/diamonds` - Get all diamonds (authenticated)
- `GET /api/diamonds/public` - Get marketplace diamonds (public)
- `POST /api/diamonds` - Add new diamond (owner only)
- `PATCH /api/diamonds/:id/approve` - Approve for polishing (owner only)
- `PATCH /api/diamonds/:id/marketplace` - Move to marketplace (owner only)

### Polishing
- `POST /api/polishing/assign` - Assign diamond to employee (manager only)
- `GET /api/polishing/records` - Get polishing records
- `PATCH /api/polishing/complete/:recordId` - Mark polishing complete (manager only)
- `GET /api/polishing/earnings` - Get employee earnings (employee only)

### Analytics
- `GET /api/analytics/dashboard` - Get analytics data (owner only)

### Users
- `GET /api/users` - Get all users (owner/manager only)
- `GET /api/users/employees` - Get employees (manager only)

## Project Structure

\`\`\`
diamond-management-system/
├── backend/
│   ├── models/          # MongoDB models (User, Diamond, PolishingRecord)
│   ├── routes/          # API routes (auth, diamonds, polishing, analytics)
│   ├── middleware/      # Authentication middleware
│   ├── scripts/         # Database seeding scripts
│   ├── server.js        # Express server entry point
│   ├── package.json     # Backend dependencies
│   └── .env             # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components (dashboards, forms)
│   │   ├── contexts/    # React contexts (AuthContext)
│   │   ├── services/    # API service functions
│   │   ├── hooks/       # Custom React hooks
│   │   ├── App.jsx      # Main App component
│   │   └── main.jsx     # React entry point
│   ├── public/          # Static assets
│   ├── package.json     # Frontend dependencies
│   ├── vite.config.js   # Vite configuration
│   └── tailwind.config.js # Tailwind CSS configuration
└── README.md
\`\`\`

## Key Features Explained

### Diamond Lifecycle
1. **In Stock**: Diamond added to inventory
2. **Approved for Polish**: Owner approves diamond for polishing
3. **Assigned**: Manager assigns diamond to employee
4. **Done**: Polishing completed
5. **Marketplace**: Available for public sale

### Role Permissions
- **Owner**: Can add diamonds, approve for polishing, view analytics, move to marketplace
- **Manager**: Can assign diamonds to employees, mark work complete, manage salaries
- **Employee**: Can view assigned work, track earnings, see work history

### Analytics Features
- Diamond status distribution
- Employee performance rankings
- Monthly polishing trends
- Marketplace revenue tracking
- Completion rate analysis

## Development Scripts

### Backend
\`\`\`bash
cd backend
npm run dev      # Start development server with nodemon
npm start        # Start production server
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview production build
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
