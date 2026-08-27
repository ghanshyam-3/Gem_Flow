import express from "express"
import { Op } from "sequelize"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"
import User from "../models/User.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

const polishingIncludes = [
  { model: Diamond, as: "diamond", attributes: ["diamondId", "name", "carat", "color", "clarity"] },
  { model: User, as: "employee", attributes: ["firstName", "lastName", "username"] },
  { model: User, as: "manager", attributes: ["firstName", "lastName", "username"] },
]

// Assign diamond to employee (Manager only)
router.post("/assign", authenticate, authorize("manager"), async (req, res) => {
  try {
    const { diamondId, employeeId, perPolishPrice, notes } = req.body

    const diamond = await Diamond.findByPk(diamondId)
    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    if (diamond.status !== "approve_for_polish") {
      return res.status(400).json({ message: "Diamond is not approved for polishing" })
    }

    const employee = await User.findByPk(employeeId)
    if (!employee || employee.role !== "employee") {
      return res.status(404).json({ message: "Employee not found" })
    }

    // Generate unique record ID
    const recordId = `PR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create polishing record
    const createdRecord = await PolishingRecord.create({
      recordId,
      diamondId: diamond.id,
      employeeId,
      managerId: req.user.id,
      perPolishPrice,
      notes,
    })

    // Update diamond status and assign worker
    await diamond.update({
      status: "assigned",
      currentWorkerId: employeeId,
    })

    const polishingRecord = await PolishingRecord.findByPk(createdRecord.id, {
      include: polishingIncludes,
    })

    res.status(201).json({
      message: "Diamond assigned successfully",
      polishingRecord,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get polishing records
router.get("/records", authenticate, async (req, res) => {
  try {
    const query = {}

    // Filter based on user role
    if (req.user.role === "employee") {
      query.employeeId = req.user.id
    } else if (req.user.role === "manager") {
      query.managerId = req.user.id
    }

    const { month, year, status } = req.query

    if (month && year) {
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0, 23, 59, 59)
      query.createdAt = { [Op.gte]: startDate, [Op.lte]: endDate }
    }

    if (status) {
      query.status = status
    }

    const records = await PolishingRecord.findAll({
      where: query,
      include: polishingIncludes,
      order: [["createdAt", "DESC"]],
    })

    res.json(records)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Mark polishing complete (Manager only)
router.patch("/complete/:recordId", authenticate, authorize("manager"), async (req, res) => {
  try {
    const polishingRecord = await PolishingRecord.findOne({
      where: { recordId: req.params.recordId },
    })

    if (!polishingRecord) {
      return res.status(404).json({ message: "Polishing record not found" })
    }

    if (polishingRecord.managerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Access denied" })
    }

    await polishingRecord.update({
      status: "completed",
      endDate: new Date(),
    })

    // Update diamond status
    const diamond = await Diamond.findByPk(polishingRecord.diamondId)
    if (diamond) {
      await diamond.update({ status: "done" })
    }

    res.json({
      message: "Polishing marked as complete",
      polishingRecord,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get employee earnings
router.get("/earnings", authenticate, authorize("employee"), async (req, res) => {
  try {
    const { month, year } = req.query
    const query = {
      employeeId: req.user.id,
      status: "completed",
    }

    if (month && year) {
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0, 23, 59, 59)
      query.endDate = { [Op.gte]: startDate, [Op.lte]: endDate }
    }

    const completedRecords = await PolishingRecord.findAll({
      where: query,
    })

    const totalPerPolishEarnings = completedRecords.reduce((sum, record) => {
      return sum + record.perPolishPrice
    }, 0)

    const user = await User.findByPk(req.user.id)
    const fixedSalary = user ? user.fixedSalary || 0 : 0

    res.json({
      fixedSalary,
      perPolishEarnings: totalPerPolishEarnings,
      totalEarnings: fixedSalary + totalPerPolishEarnings,
      completedJobs: completedRecords.length,
      records: completedRecords,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
