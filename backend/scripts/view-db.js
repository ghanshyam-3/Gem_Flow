import dotenv from "dotenv"
import sequelize from "../config/db.js"
import User from "../models/User.js"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"

dotenv.config()

const viewDatabase = async () => {
  try {
    await sequelize.authenticate()
    console.log("==========================================")
    console.log("  MYSQL DATABASE: diamond_management      ")
    console.log("==========================================\n")

    // 1. Users Table
    const users = await User.findAll({ attributes: { exclude: ["password"] }, raw: true })
    console.log("📌 TABLE: users (Total:", users.length, ")")
    console.table(users)
    console.log("\n------------------------------------------\n")

    // 2. Diamonds Table
    const diamonds = await Diamond.findAll({ raw: true })
    console.log("💎 TABLE: diamonds (Total:", diamonds.length, ")")
    console.table(
      diamonds.map((d) => ({
        id: d.id,
        diamondId: d.diamondId,
        name: d.name,
        carat: d.carat,
        color: d.color,
        clarity: d.clarity,
        status: d.status,
        price: d.price,
        addedBy: d.addedBy,
        currentWorkerId: d.currentWorkerId,
      }))
    )
    console.log("\n------------------------------------------\n")

    // 3. Polishing Records Table
    const records = await PolishingRecord.findAll({ raw: true })
    console.log("🏭 TABLE: polishing_records (Total:", records.length, ")")
    console.table(records)
    console.log("\n==========================================")
  } catch (error) {
    console.error("Error viewing database:", error)
  } finally {
    await sequelize.close()
    process.exit(0)
  }
}

viewDatabase()
