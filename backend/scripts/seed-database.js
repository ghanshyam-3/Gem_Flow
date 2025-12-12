// MongoDB seeding script for development
import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import dotenv from "dotenv"

dotenv.config()

// Import models
import User from "../models/User.js"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing data
    await User.deleteMany({})
    await Diamond.deleteMany({})
    await PolishingRecord.deleteMany({})
    console.log("Cleared existing data")

    // Create users
    const hashedPassword = await bcrypt.hash("password123", 12)

    const owner = await User.create({
      username: "owner",
      email: "owner@demo.com",
      password: hashedPassword,
      role: "owner",
      firstName: "John",
      lastName: "Owner",
      fixedSalary: 0,
    })

    const manager = await User.create({
      username: "manager",
      email: "manager@demo.com",
      password: hashedPassword,
      role: "manager",
      firstName: "Jane",
      lastName: "Manager",
      fixedSalary: 5000,
    })

    const employee1 = await User.create({
      username: "employee1",
      email: "employee1@demo.com",
      password: hashedPassword,
      role: "employee",
      firstName: "Mike",
      lastName: "Smith",
      fixedSalary: 3000,
    })

    const employee2 = await User.create({
      username: "employee2",
      email: "employee2@demo.com",
      password: hashedPassword,
      role: "employee",
      firstName: "Sarah",
      lastName: "Johnson",
      fixedSalary: 3200,
    })

    console.log("Created users")

    // Create diamonds
    const diamonds = [
      {
        diamondId: "DM001",
        name: "Brilliant Round Diamond",
        carat: 1.5,
        color: "D",
        clarity: "VVS1",
        status: "marketplace",
        price: 15000,
        description: "Exceptional brilliant round diamond with perfect clarity",
        addedBy: owner._id,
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
        addedBy: owner._id,
      },
      {
        diamondId: "DM003",
        name: "Emerald Cut Diamond",
        carat: 1.8,
        color: "F",
        clarity: "VVS2",
        status: "done",
        price: 0,
        addedBy: owner._id,
      },
      {
        diamondId: "DM004",
        name: "Oval Diamond",
        carat: 1.2,
        color: "G",
        clarity: "VS2",
        status: "assigned",
        currentWorkerId: employee1._id,
        addedBy: owner._id,
      },
      {
        diamondId: "DM005",
        name: "Cushion Cut Diamond",
        carat: 1.7,
        color: "H",
        clarity: "SI1",
        status: "approve_for_polish",
        addedBy: owner._id,
      },
      {
        diamondId: "DM006",
        name: "Pear Shaped Diamond",
        carat: 1.3,
        color: "I",
        clarity: "SI2",
        status: "in_stock",
        addedBy: owner._id,
      },
    ]

    const createdDiamonds = await Diamond.insertMany(diamonds)
    console.log("Created diamonds")

    // Create polishing records
    const polishingRecords = [
      {
        recordId: "PR-001",
        diamondId: createdDiamonds.find((d) => d.diamondId === "DM004")._id,
        employeeId: employee1._id,
        managerId: manager._id,
        perPolishPrice: 500,
        status: "assigned",
        notes: "Handle with extra care - high value diamond",
      },
      {
        recordId: "PR-002",
        diamondId: createdDiamonds.find((d) => d.diamondId === "DM003")._id,
        employeeId: employee2._id,
        managerId: manager._id,
        perPolishPrice: 600,
        status: "completed",
        startDate: new Date("2024-01-15"),
        endDate: new Date("2024-01-20"),
        notes: "Excellent work completed on schedule",
      },
    ]

    await PolishingRecord.insertMany(polishingRecords)
    console.log("Created polishing records")

    console.log("Database seeded successfully!")
    console.log("\nDemo Credentials:")
    console.log("Owner: owner@demo.com / password123")
    console.log("Manager: manager@demo.com / password123")
    console.log("Employee 1: employee1@demo.com / password123")
    console.log("Employee 2: employee2@demo.com / password123")
  } catch (error) {
    console.error("Error seeding database:", error)
  } finally {
    await mongoose.disconnect()
    console.log("Disconnected from MongoDB")
  }
}

seedDatabase()
