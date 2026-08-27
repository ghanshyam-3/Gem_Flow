# 💎 Diamond Management System: Architecture, Database Design & Interview Master Guide

This guide is your single source of truth for understanding, explaining, defending, and modifying the Diamond Management System in a high-pressure technical interview.

---

## 🏗️ 1. Complete System Architecture

The application is structured as a decoupled **Client-Server Single Page Application (SPA)** utilizing Node.js, Express, React, and MySQL.

```mermaid
graph TD
    %% Frontend Client Layer
    subgraph Frontend [React SPA Client - Port 3000]
        UI[Views / Pages]
        Ctx[Auth Context - Session State]
        Axios[Axios Client - Proxy /api]
    end

    %% Web Server Layer
    subgraph Backend [Express API Server - Port 5000]
        Server[server.js - HTTP Entry Point]
        AuthMW[authenticate Middleware - JWT]
        RoleMW[authorize Middleware - RBAC]
        Routes[Route Handlers - Controllers]
    end

    %% Database Layer
    subgraph Database [MySQL Database - Port 3306]
        Sequelize[Sequelize ORM - Connection Pool]
        UTable[(users Table)]
        DTable[(diamonds Table)]
        PTable[(polishing_records Table)]
    end

    %% Requests & Responses
    UI -->|1. User Clicks / Inputs| Ctx
    Ctx -->|2. Authenticates Request| Axios
    Axios -->|3. Proxy GET/POST to /api| Server
    Server -->|4. Verifies JWT| AuthMW
    AuthMW -->|5. Confirms Role| RoleMW
    RoleMW -->|6. Routes payload| Routes
    Routes -->|7. Queries ORM| Sequelize
    Sequelize -->|8. SQL Queries| UTable
    Sequelize -->|8. SQL Queries| DTable
    Sequelize -->|8. SQL Queries| PTable
```

### Technology Decisions & Rationales
*   **MySQL Server (Sequelize ORM)**: Chosen for its strict ACID compliance, relational integrity, and strong foreign key support. Diamond inventory, user roles, and polishing workflows have clear, strict relationships (e.g. Users assigned to Diamonds, Managers creating Polishing Records). Relational tables with foreign key constraints enforce high transactional safety.
*   **Express.js Backend**: Lightweight, modular API layer enforcing JWT authentication, Role-Based Access Control (RBAC), and clean ORM interaction.
*   **React SPA Frontend**: Component-based UI leveraging React Query, Tailwind CSS, and Recharts for responsive real-time management and analytics visualization.

---

## 🗄️ 2. MySQL Database Schema & Relationships

The MySQL database consists of 3 relational tables with primary keys, foreign keys, enums, unique indexes, and timestamps:

### 1. `users` Table
- **`id`**: `INT AUTO_INCREMENT PRIMARY KEY`
- **`username`**: `VARCHAR(255) UNIQUE NOT NULL`
- **`email`**: `VARCHAR(255) UNIQUE NOT NULL`
- **`password`**: `VARCHAR(255) NOT NULL` (Hashed with `bcryptjs`, work factor 12)
- **`role`**: `ENUM('owner', 'manager', 'employee') NOT NULL`
- **`firstName`**, **`lastName`**: `VARCHAR(255) NOT NULL`
- **`fixedSalary`**: `DECIMAL(10,2) DEFAULT 0.00`
- **`isActive`**: `BOOLEAN DEFAULT TRUE`
- **`createdAt`**, **`updatedAt`**: `DATETIME`

### 2. `diamonds` Table
- **`id`**: `INT AUTO_INCREMENT PRIMARY KEY`
- **`diamondId`**: `VARCHAR(255) UNIQUE NOT NULL` (e.g., "DM001")
- **`name`**: `VARCHAR(255) NOT NULL`
- **`carat`**: `DECIMAL(8,2) NOT NULL`
- **`color`**: `ENUM('D'..'Z') NOT NULL`
- **`clarity`**: `ENUM('FL'..'I3') NOT NULL`
- **`status`**: `ENUM('in_stock', 'approve_for_polish', 'assigned', 'done', 'marketplace') DEFAULT 'in_stock'`
- **`currentWorkerId`**: `INT NULLABLE` (`FOREIGN KEY -> users(id) ON DELETE SET NULL`)
- **`price`**: `DECIMAL(12,2) DEFAULT 0.00`
- **`images`**: `JSON DEFAULT ('[]')`
- **`description`**: `TEXT NULLABLE`
- **`qrCode`**: `LONGTEXT NULLABLE`
- **`addedBy`**: `INT NOT NULL` (`FOREIGN KEY -> users(id) ON DELETE CASCADE`)
- **`createdAt`**, **`updatedAt`**: `DATETIME`

### 3. `polishing_records` Table
- **`id`**: `INT AUTO_INCREMENT PRIMARY KEY`
- **`recordId`**: `VARCHAR(255) UNIQUE NOT NULL` (e.g., "PR-001")
- **`diamondId`**: `INT NOT NULL` (`FOREIGN KEY -> diamonds(id) ON DELETE CASCADE`)
- **`employeeId`**: `INT NOT NULL` (`FOREIGN KEY -> users(id) ON DELETE CASCADE`)
- **`managerId`**: `INT NOT NULL` (`FOREIGN KEY -> users(id) ON DELETE CASCADE`)
- **`startDate`**: `DATETIME DEFAULT CURRENT_TIMESTAMP`
- **`endDate`**: `DATETIME NULLABLE`
- **`perPolishPrice`**: `DECIMAL(10,2) NOT NULL`
- **`status`**: `ENUM('assigned', 'in_progress', 'completed') DEFAULT 'assigned'`
- **`notes`**: `TEXT NULLABLE`
- **`createdAt`**, **`updatedAt`**: `DATETIME`

---

## 🎯 3. How MySQL Works in This Project (Interview Defense Guide)

### Question 1: "Why MySQL instead of MongoDB for a Diamond Management System?"
> **Answer**: 
> "In a diamond manufacturing and marketplace business, transactional integrity and consistency are critical. We are managing financial compensation (fixed salary + per-polish rate), diamond status transitions across workflow stages, and public marketplace listings. 
> MySQL provides ACID guarantees, strict foreign key constraints (preventing orphan records if a worker or diamond is deleted), and efficient SQL aggregation joins for real-time analytics. Using Sequelize ORM allows us to maintain clean model definitions, automatic migration synchronization, connection pooling, and parameter-bound SQL queries that completely eliminate SQL injection risks."

### Question 2: "How do database queries and joins work in your backend?"
> **Answer**: 
> "Our backend uses Sequelize ORM mapped directly to MySQL. For complex queries like the Analytics Dashboard, we utilize optimized SQL JOINs and aggregation functions (`COUNT`, `SUM`, `CONCAT`, `GROUP BY`, `MONTH()`, `YEAR()`). For standard resource endpoints, Sequelize `include` clauses execute SQL `LEFT OUTER JOIN`s to hydrate relational entities in a single efficient query."

### Question 3: "How do you handle security, authentication, and SQL injection?"
> **Answer**: 
> "1. **SQL Injection Prevention**: All queries pass through Sequelize parameter binding or parameterized replacements (`:startOfYear`), avoiding raw string concatenation.
> 2. **Authentication**: Passwords are standardly hashed using `bcrypt` (12 rounds) before storage. JWT tokens store signed payloads containing user IDs and roles.
> 3. **Authorization**: Express middleware enforces role-based permissions (`owner`, `manager`, `employee`) on every protected route."
