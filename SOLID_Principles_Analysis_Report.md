# SOLID Principles Analysis Report
## Project: Diamond Management System (MERN Stack)

This report evaluates the Diamond Management System's codebase against the **SOLID principles of object-oriented design and clean architecture**. It identifies design violations in both the backend and frontend, references exact code paths and lines, and provides architectural blueprints to migrate the codebase to a production-level standard.

---

## 📊 Summary of Findings

| Principle | Followed? | Impact on Production Level |
| :--- | :---: | :--- |
| **S**ingle Responsibility Principle (SRP) | **No** | High coupling. Changes to database queries or business rules require editing the routing/delivery files. |
| **O**pen-Closed Principle (OCP) | **No** | Rigid flow control. Adding new diamond states or salary structures requires modifying core backend files. |
| **L**iskov Substitution Principle (LSP) | **Partially** | Role-based branching (`if/else` checks on strings) prevents polymorphic handling of user roles. |
| **I**nterface Segregation Principle (ISP) | **No** | Client imports massive service configurations; lack of clean Data Transfer Objects (DTOs) leaks database schemas. |
| **D**ependency Inversion Principle (DIP) | **No** | Zero testability. Route controllers directly import database models (Mongoose) and third-party libraries (`qrcode`). |

---

## 🔍 Detailed Violations and Code References

### 1. Single Responsibility Principle (SRP)
> **Definition**: A class or module should have one, and only one, reason to change.

#### Backend Violation: Overloaded Route Controllers
In the backend, route controllers act as routers, validators, business logic containers, and direct database database-access clients.
*   **File Reference**: [diamonds.js](file:///d:/Project/SEM%205/Diamond/backend/routes/diamonds.js)
    *   **Lines 48–92 (`router.post("/")`)**:
        *   Checks route access credentials.
        *   Checks if a diamond already exists in the database.
        *   Directly imports and runs `qrcode` to generate a base64 data URL representing details.
        *   Directly initializes the Mongoose `Diamond` schema and executes `.save()`.
*   **File Reference**: [polishing.js](file:///d:/Project/SEM%205/Diamond/backend/routes/polishing.js)
    *   **Lines 10–61 (`router.post("/assign")`)**:
        *   Fetches the diamond and worker from MongoDB.
        *   Implements inventory validation rules (checks if the status is approved for polish).
        *   Generates a unique `recordId` using random strings (`Math.random().toString(36)...`).
        *   Creates and saves a new `PolishingRecord` database entity.
        *   Updates the `Diamond` state database entity.

#### Frontend Violation: Direct Fetching in Presentation Components
Although a custom React hook [useDiamonds.js](file:///d:/Project/SEM%205/Diamond/frontend/src/hooks/useDiamonds.js) exists to handle diamond fetching and state management, presentation pages completely bypass it.
*   **File Reference**: [OwnerDashboard.jsx](file:///d:/Project/SEM%205/Diamond/frontend/src/pages/OwnerDashboard.jsx)
    *   **Lines 14–105**: Bypasses the hook and directly orchestrates fetching with `useState`, `useEffect`, and calls backend API services inside the React views. The component is responsible for both styling layout and handling operational data requests.

---

### 2. Open-Closed Principle (OCP)
> **Definition**: Software entities should be open for extension, but closed for modification.

#### Backend Violation: Hardcoded Business Rule State Transitions
If the business decides to introduce a new diamond status (e.g., `in_refinement` or `lab_certified`), developer must modify core route handlers.
*   **File Reference**: [diamonds.js](file:///d:/Project/SEM%205/Diamond/backend/routes/diamonds.js)
    *   **Lines 104–106**: Strict status condition is hardcoded:
        ```javascript
        if (diamond.status !== "in_stock") {
          return res.status(400).json({ message: "Diamond is not in stock" })
        }
        ```
    *   **Lines 130–132**: Similar status constraints are hardcoded to check if a diamond can be moved to the marketplace:
        ```javascript
        if (diamond.status !== "done") {
          return res.status(400).json({ message: "Diamond polishing is not complete" })
        }
        ```

#### Backend Violation: Hardcoded Salary Calculation Pricing Model
*   **File Reference**: [polishing.js](file:///d:/Project/SEM%205/Diamond/backend/routes/polishing.js)
    *   **Lines 147–157 (`router.get("/earnings")`)**:
        The earnings logic is hardcoded as a fixed salary combined with a reduce operation over a numerical field on the polishing records. If a manager decides to add commission thresholds, penalties, or performance multipliers, this file must be modified directly.

---

### 3. Liskov Substitution Principle (LSP)
> **Definition**: Subclasses should be substitutable for their base classes without altering program correctness.

#### Backend Violation: Conditional Branching on User Role Types
Because Javascript is dynamically typed, the codebase relies on string checks on user roles (`"owner"`, `"manager"`, `"employee"`) to govern control structures and filter DB collections.
*   **File Reference**: [polishing.js](file:///d:/Project/SEM%205/Diamond/backend/routes/polishing.js)
    *   **Lines 69–73**:
        ```javascript
        if (req.user.role === "employee") {
          query.employeeId = req.user._id
        } else if (req.user.role === "manager") {
          query.managerId = req.user._id
        }
        ```
*   **Impact**: Adding a new role (e.g., `external_auditor`) requires tracking down every role-based conditional block in route files to ensure the auditor can query the database context correctly.

---

### 4. Interface Segregation Principle (ISP)
> **Definition**: Clients should not be forced to depend on methods they do not use.

#### Client-Side Violation: Monolithic API Client
*   **File Reference**: [api.js](file:///d:/Project/SEM%205/Diamond/frontend/src/services/api.js)
    *   All system endpoints (`authAPI`, `diamondAPI`, `userAPI`, `polishingAPI`, `analyticsAPI`, `marketplaceAPI`) are bundled into a single file exporting a massive object.
    *   Any page that requires just a simple operation is coupled to the configuration of all API services.

#### Data Contract Violation: Lack of Data Transfer Objects (DTOs)
*   The database documents (Mongoose objects) are returned directly to the client as responses (`res.json(diamonds)` or `res.json(polishingRecord)`). Database internal structures (such as password flags, metadata, internal database flags, or unformatted relations) leak into the client network interface. If a DB schema field is changed, the frontend client layout breaks immediately.

---

## 5. Dependency Inversion Principle (DIP)
> **Definition**: Depend upon abstractions, not concretions. High-level modules should not depend on low-level modules; both must depend on abstractions.

#### Backend Violation: Tightly Coupled Database Models
The route controllers directly depend on the Mongoose ODM layer and third-party utility modules.
*   **File Reference**: [diamonds.js](file:///d:/Project/SEM%205/Diamond/backend/routes/diamonds.js)
    *   **Lines 1–4**:
        ```javascript
        import express from "express"
        import QRCode from "qrcode"
        import Diamond from "../models/Diamond.js"
        ```
*   **Impact**:
    *   **Zero Unit Testability**: You cannot unit-test the business logic of checking, assignment, or completion flow without spinning up MongoDB.
    *   **Vendor Lock-in**: If the organization upgrades to an SQL database or external CRM (e.g., SAP or Salesforce), all route handlers must be entirely rewritten because they depend directly on Mongoose model API methods (`.find()`, `.findByIdAndUpdate()`, `.save()`).

---

## 🛠️ Proposed Refactored Architecture (Production-Grade Code)

To align this project with SOLID principles, the backend should be refactored into a **Layered Architecture (Controller-Service-Repository)** with **Dependency Injection (DI)**.

### 📐 Structural Diagram

```mermaid
graph TD
    %% Delivery / Interface Layer
    subgraph Delivery [Delivery Layer]
        Router[Express Router]
        Ctrl[DiamondController]
    end

    %% Abstraction Layer
    subgraph Interfaces [Interfaces / Abstraction]
        IDiamondRepo[IDiamondRepository Interface]
        IQRService[IQRCodeService Interface]
    end

    %% Application Core Layer
    subgraph Application [Application Core]
        Svc[DiamondService]
    end

    %% Infrastructure Layer
    subgraph Infrastructure [Infrastructure Layer]
        MongoRepo[MongoDiamondRepository]
        QRServiceImpl[QRCodeService]
        MongooseModel[Mongoose Diamond Model]
    end

    %% Relationships
    Router -->|Calls| Ctrl
    Ctrl -->|Uses| Svc
    Svc -->|Depends on Abstraction| IDiamondRepo
    Svc -->|Depends on Abstraction| IQRService
    
    %% Dependency Injection wiring
    MongoRepo -.->|Implements| IDiamondRepo
    QRServiceImpl -.->|Implements| IQRService
    MongoRepo -->|Queries| MongooseModel
```

---

## 📝 Concrete Migration Code Blueprints

### A. Fixing DIP & SRP (Backend Service & Repository Setup)

#### 1. The Repository Abstraction (Interfaces & Mongoose implementation)
We extract database access to a separate class implementing a common interface framework.

```javascript
// backend/src/repositories/interfaces/IDiamondRepository.js
export class IDiamondRepository {
  async findById(id) { throw new Error("Method not implemented"); }
  async findByCode(diamondId) { throw new Error("Method not implemented"); }
  async save(diamondData) { throw new Error("Method not implemented"); }
  async update(id, updateData) { throw new Error("Method not implemented"); }
}

// backend/src/repositories/MongoDiamondRepository.js
import { IDiamondRepository } from "./interfaces/IDiamondRepository.js";
import DiamondModel from "../models/Diamond.js";

export class MongoDiamondRepository extends IDiamondRepository {
  async findById(id) {
    return await DiamondModel.findById(id).populate("addedBy", "firstName lastName");
  }
  
  async findByCode(diamondId) {
    return await DiamondModel.findOne({ diamondId });
  }

  async save(diamondData) {
    const diamond = new DiamondModel(diamondData);
    return await diamond.save();
  }

  async update(id, updateData) {
    return await DiamondModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
  }
}
```

#### 2. Service Layer (Business Logic encapsulation)
The service layer contains *only* business actions (e.g. generating QR codes, validating status) and does not know anything about Express or MongoDB.

```javascript
// backend/src/services/DiamondService.js
export class DiamondService {
  // Dependencies are injected via the constructor (DIP)
  constructor(diamondRepository, qrCodeService) {
    this.diamondRepo = diamondRepository;
    this.qrService = qrCodeService;
  }

  async addDiamond(diamondData, userId) {
    const existing = await this.diamondRepo.findByCode(diamondData.diamondId);
    if (existing) {
      throw new Error("Diamond ID already exists");
    }

    // Encapsulated logic for QR Code generation
    const qrPayload = JSON.stringify({
      diamondId: diamondData.diamondId,
      name: diamondData.name,
      carat: diamondData.carat
    });
    const qrCode = await this.qrService.generateDataURL(qrPayload);

    const saved = await this.diamondRepo.save({
      ...diamondData,
      qrCode,
      addedBy: userId
    });

    return saved;
  }

  async approveForPolish(id) {
    const diamond = await this.diamondRepo.findById(id);
    if (!diamond) {
      throw new Error("Diamond not found");
    }

    // Enforcing business rule state machine
    if (diamond.status !== "in_stock") {
      throw new Error("Diamond is not in stock");
    }

    diamond.status = "approve_for_polish";
    return await this.diamondRepo.update(id, { status: "approve_for_polish" });
  }
}
```

#### 3. Delivery Layer (Clean Controller)
The controller is only responsible for parsing inputs and communicating outputs.

```javascript
// backend/src/controllers/DiamondController.js
export class DiamondController {
  constructor(diamondService) {
    this.diamondService = diamondService;
  }

  addDiamond = async (req, res) => {
    try {
      const diamond = await this.diamondService.addDiamond(req.body, req.user._id);
      return res.status(201).json({ message: "Diamond added successfully", diamond });
    } catch (error) {
      if (error.message === "Diamond ID already exists") {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  }

  approveDiamond = async (req, res) => {
    try {
      const diamond = await this.diamondService.approveForPolish(req.params.id);
      return res.json({ message: "Diamond approved for polishing", diamond });
    } catch (error) {
      const status = error.message === "Diamond not found" ? 404 : 400;
      return res.status(status).json({ message: error.message });
    }
  }
}
```

### B. Fixing OCP (Strategy Pattern for Pricing & Salary calculations)

Instead of hardcoding earnings calculations inside routes, write a calculation strategy framework.

```javascript
// backend/src/services/pricing/EarningsCalculator.js
export class EarningsCalculator {
  constructor(strategies) {
    this.strategies = strategies; // Array of salary calculator strategies
  }

  calculate(user, completedRecords) {
    let totalEarnings = 0;
    
    // Apply each matching strategy
    for (const strategy of this.strategies) {
      if (strategy.appliesTo(user)) {
        totalEarnings += strategy.calculateEarnings(user, completedRecords);
      }
    }
    
    return totalEarnings;
  }
}

// backend/src/services/pricing/FixedSalaryStrategy.js
export class FixedSalaryStrategy {
  appliesTo(user) {
    return user.role === "employee";
  }
  calculateEarnings(user) {
    return user.fixedSalary || 0;
  }
}

// backend/src/services/pricing/PerPolishPieceRateStrategy.js
export class PerPolishPieceRateStrategy {
  appliesTo(user) {
    return user.role === "employee";
  }
  calculateEarnings(user, completedRecords) {
    return completedRecords.reduce((sum, record) => sum + record.perPolishPrice, 0);
  }
}
```

### C. Fixing ISP (Frontend API segregation)

Instead of importing a single massive `api.js` client, separate operations into separate service interfaces:

```javascript
// frontend/src/services/diamondService.js
import api from "./apiClient"

export const getPublicDiamonds = () => api.get("/diamonds/public")
export const getAllDiamonds = (params) => api.get("/diamonds", { params })
export const addDiamond = (diamondData) => api.post("/diamonds", diamondData)
```
```javascript
// frontend/src/services/polishingService.js
import api from "./apiClient"

export const assignDiamond = (data) => api.post("/polishing/assign", data)
export const getPolishingRecords = (params) => api.get("/polishing/records", { params })
```

---

## 🚀 Step-by-Step Production Roadmap

1. **Migrate to TypeScript**: Enforce interfaces, abstract types, and compile-time verification across backend/frontend packages.
2. **Implement Dependency Injection Container**: Wire up services, repositories, and controllers using `Awilix` or similar middleware container framework.
3. **Decouple route code**: Move database calls out of Express route files into isolated `MongoRepository` modules.
4. **Isolate Presentation Layers**: Move all dashboard fetch and UI state controls into page-specific hooks (e.g. `useOwnerDashboard.js`).
5. **Write Unit Tests**: Set up Vitest or Jest. Verify the business rules inside the services using clean mocks for repositories.
