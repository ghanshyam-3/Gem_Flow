import mongoose from "mongoose"
import dotenv from "dotenv"
import sequelize from "../config/db.js"
import User from "../models/User.js"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"

dotenv.config()

const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/diamond-management"

const userMongoSchema = new mongoose.Schema({}, { strict: false })
const diamondMongoSchema = new mongoose.Schema({}, { strict: false })
const polishingMongoSchema = new mongoose.Schema({}, { strict: false })

const MongoUser = mongoose.model("MongoUser", userMongoSchema, "users")
const MongoDiamond = mongoose.model("MongoDiamond", diamondMongoSchema, "diamonds")
const MongoPolishingRecord = mongoose.model("MongoPolishingRecord", polishingMongoSchema, "polishingrecords")

const migrate = async () => {
  try {
    console.log("Starting MongoDB to MySQL Migration...")
    await sequelize.authenticate()
    await sequelize.sync({ alter: true })
    console.log("Connected to MySQL")

    await mongoose.connect(mongoUri)
    console.log("Connected to MongoDB at", mongoUri)

    const mongoUsers = await MongoUser.find({}).lean()
    console.log(`Found ${mongoUsers.length} MongoDB users`)

    const userIdMap = new Map()

    for (const u of mongoUsers) {
      let [mysqlUser] = await User.findOrCreate({
        where: { username: u.username },
        defaults: {
          username: u.username,
          email: u.email,
          password: u.password,
          role: u.role,
          firstName: u.firstName,
          lastName: u.lastName,
          fixedSalary: u.fixedSalary || 0,
          isActive: u.isActive !== undefined ? u.isActive : true,
          createdAt: u.createdAt || new Date(),
          updatedAt: u.updatedAt || new Date(),
        },
      })
      userIdMap.set(u._id.toString(), mysqlUser.id)
    }

    const mongoDiamonds = await MongoDiamond.find({}).lean()
    console.log(`Found ${mongoDiamonds.length} MongoDB diamonds`)

    const diamondIdMap = new Map()

    for (const d of mongoDiamonds) {
      const addedByMysqlId = userIdMap.get(d.addedBy?.toString())
      const currentWorkerMysqlId = d.currentWorkerId ? userIdMap.get(d.currentWorkerId.toString()) : null

      if (!addedByMysqlId) {
        console.warn(`Skipping diamond ${d.diamondId}: addedBy user not found in MySQL map`)
        continue
      }

      let [mysqlDiamond] = await Diamond.findOrCreate({
        where: { diamondId: d.diamondId },
        defaults: {
          diamondId: d.diamondId,
          name: d.name,
          carat: d.carat,
          color: d.color,
          clarity: d.clarity,
          status: d.status || "in_stock",
          currentWorkerId: currentWorkerMysqlId,
          price: d.price || 0,
          images: d.images || [],
          description: d.description || null,
          qrCode: d.qrCode || null,
          addedBy: addedByMysqlId,
          createdAt: d.createdAt || new Date(),
          updatedAt: d.updatedAt || new Date(),
        },
      })
      diamondIdMap.set(d._id.toString(), mysqlDiamond.id)
    }

    const mongoRecords = await MongoPolishingRecord.find({}).lean()
    console.log(`Found ${mongoRecords.length} MongoDB polishing records`)

    for (const r of mongoRecords) {
      const diamondMysqlId = diamondIdMap.get(r.diamondId?.toString())
      const employeeMysqlId = userIdMap.get(r.employeeId?.toString())
      const managerMysqlId = userIdMap.get(r.managerId?.toString())

      if (!diamondMysqlId || !employeeMysqlId || !managerMysqlId) {
        console.warn(`Skipping record ${r.recordId}: missing referenced entities`)
        continue
      }

      await PolishingRecord.findOrCreate({
        where: { recordId: r.recordId },
        defaults: {
          recordId: r.recordId,
          diamondId: diamondMysqlId,
          employeeId: employeeMysqlId,
          managerId: managerMysqlId,
          startDate: r.startDate || new Date(),
          endDate: r.endDate || null,
          perPolishPrice: r.perPolishPrice,
          status: r.status || "assigned",
          notes: r.notes || null,
          createdAt: r.createdAt || new Date(),
          updatedAt: r.updatedAt || new Date(),
        },
      })
    }

    console.log("Migration completed successfully!")
  } catch (error) {
    console.error("Migration error:", error)
  } finally {
    await mongoose.disconnect()
    await sequelize.close()
    process.exit(0)
  }
}

migrate()
