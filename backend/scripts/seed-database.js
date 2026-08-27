import dotenv from "dotenv"
import sequelize from "../config/db.js"
import User from "../models/User.js"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"

dotenv.config()

const seedDatabase = async () => {
  try {
    // Authenticate and sync MySQL database
    await sequelize.authenticate()
    console.log("Connected to MySQL")

    // Force sync tables (drops existing tables and recreates clean schema)
    await sequelize.sync({ force: true })
    console.log("Cleared existing MySQL tables and recreated schema")

    // Create users (beforeSave hook will hash password automatically)
    const owner = await User.create({
      username: "owner",
      email: "owner@demo.com",
      password: "password123",
      role: "owner",
      firstName: "John",
      lastName: "Owner",
      fixedSalary: 0,
    })

    const manager = await User.create({
      username: "manager",
      email: "manager@demo.com",
      password: "password123",
      role: "manager",
      firstName: "Jane",
      lastName: "Manager",
      fixedSalary: 5000,
    })

    const employee1 = await User.create({
      username: "employee1",
      email: "employee1@demo.com",
      password: "password123",
      role: "employee",
      firstName: "Mike",
      lastName: "Smith",
      fixedSalary: 3000,
    })

    const employee2 = await User.create({
      username: "employee2",
      email: "employee2@demo.com",
      password: "password123",
      role: "employee",
      firstName: "Sarah",
      lastName: "Johnson",
      fixedSalary: 3200,
    })

    console.log("Created users")

    // Create diamonds
    const diamondsData = [
      {
        diamondId: "DM001",
        name: "Brilliant Round Diamond",
        carat: 1.5,
        color: "D",
        clarity: "VVS1",
        status: "marketplace",
        price: 15000,
        description: "Exceptional brilliant round diamond with perfect clarity",
        addedBy: owner.id,
      },
      {
        diamondId: "DM002",
        name: "Princess Cut Diamond",
        carat: 2.0,
        color: "E",
        clarity: "VS1",
        status: "marketplace",
        price: 25000,
        description: "Beautiful princess cut diamond with excellent proportions",
        addedBy: owner.id,
      },
      {
        diamondId: "DM003",
        name: "Emerald Cut Diamond",
        carat: 1.8,
        color: "F",
        clarity: "VVS2",
        status: "done",
        price: 0,
        addedBy: owner.id,
      },
      {
        diamondId: "DM004",
        name: "Oval Diamond",
        carat: 1.2,
        color: "G",
        clarity: "VS2",
        status: "assigned",
        currentWorkerId: employee1.id,
        addedBy: owner.id,
      },
      {
        diamondId: "DM005",
        name: "Cushion Cut Diamond",
        carat: 1.7,
        color: "H",
        clarity: "SI1",
        status: "approve_for_polish",
        addedBy: owner.id,
      },
      {
        diamondId: "DM006",
        name: "Pear Shaped Diamond",
        carat: 1.3,
        color: "I",
        clarity: "SI2",
        status: "in_stock",
        addedBy: owner.id,
      },
    ]

    const createdDiamonds = await Diamond.bulkCreate(diamondsData)
    console.log("Created diamonds")

    const dm004 = createdDiamonds.find((d) => d.diamondId === "DM004")
    const dm003 = createdDiamonds.find((d) => d.diamondId === "DM003")

    // Create polishing records
    const polishingRecordsData = [
      {
        recordId: "PR-001",
        diamondId: dm004.id,
        employeeId: employee1.id,
        managerId: manager.id,
        perPolishPrice: 500,
        status: "assigned",
        notes: "Handle with extra care - high value diamond",
      },
      {
        recordId: "PR-002",
        diamondId: dm003.id,
        employeeId: employee2.id,
        managerId: manager.id,
        perPolishPrice: 600,
        status: "completed",
        startDate: new Date("2024-01-15"),
        endDate: new Date("2024-01-20"),
        notes: "Excellent work completed on schedule",
      },
    ]

    await PolishingRecord.bulkCreate(polishingRecordsData)
    console.log("Created polishing records")

    console.log("MySQL database seeded successfully!")
    console.log("\nDemo Credentials:")
    console.log("Owner: owner@demo.com / password123")
    console.log("Manager: manager@demo.com / password123")
    console.log("Employee 1: employee1@demo.com / password123")
    console.log("Employee 2: employee2@demo.com / password123")
  } catch (error) {
    console.error("Error seeding MySQL database:", error)
  } finally {
    await sequelize.close()
    console.log("Closed MySQL connection")
  }
}

seedDatabase()
