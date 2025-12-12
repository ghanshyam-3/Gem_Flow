import express from "express"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"
import User from "../models/User.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

// Assign diamond to employee (Manager only)
router.post("/assign", authenticate, authorize("manager"), async (req, res) => {
  try {
    const { diamondId, employeeId, perPolishPrice, notes } = req.body

    const diamond = await Diamond.findById(diamondId)
    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    if (diamond.status !== "approve_for_polish") {
      return res.status(400).json({ message: "Diamond is not approved for polishing" })
    }

    const employee = await User.findById(employeeId)
    if (!employee || employee.role !== "employee") {
      return res.status(404).json({ message: "Employee not found" })
    }

    // Generate unique record ID
    const recordId = `PR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create polishing record
    const polishingRecord = new PolishingRecord({
      recordId,
      diamondId: diamond._id,
      employeeId,
      managerId: req.user._id,
      perPolishPrice,
      notes,
    })

    await polishingRecord.save()

    // Update diamond status and assign worker
    diamond.status = "assigned"
    diamond.currentWorkerId = employeeId
    await diamond.save()

    await polishingRecord.populate([
      { path: "diamondId", select: "diamondId name carat color clarity" },
      { path: "employeeId", select: "firstName lastName username" },
      { path: "managerId", select: "firstName lastName username" },
    ])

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
      query.employeeId = req.user._id
    } else if (req.user.role === "manager") {
      query.managerId = req.user._id
    }

    const { month, year, status } = req.query

    if (month && year) {
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0)
      query.createdAt = { $gte: startDate, $lte: endDate }
    }

    if (status) {
      query.status = status
    }

    const records = await PolishingRecord.find(query)
      .populate("diamondId", "diamondId name carat color clarity")
      .populate("employeeId", "firstName lastName username")
      .populate("managerId", "firstName lastName username")
      .sort({ createdAt: -1 })

    res.json(records)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Mark polishing complete (Manager only)
router.patch("/complete/:recordId", authenticate, authorize("manager"), async (req, res) => {
  try {
    const polishingRecord = await PolishingRecord.findOne({ recordId: req.params.recordId })

    if (!polishingRecord) {
      return res.status(404).json({ message: "Polishing record not found" })
    }

    if (polishingRecord.managerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" })
    }

    polishingRecord.status = "completed"
    polishingRecord.endDate = new Date()
    await polishingRecord.save()

    // Update diamond status
    const diamond = await Diamond.findById(polishingRecord.diamondId)
    diamond.status = "done"
    await diamond.save()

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
      employeeId: req.user._id,
      status: "completed",
    }

    if (month && year) {
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0)
      query.endDate = { $gte: startDate, $lte: endDate }
    }

    const completedRecords = await PolishingRecord.find(query)

    const totalPerPolishEarnings = completedRecords.reduce((sum, record) => {
      return sum + record.perPolishPrice
    }, 0)

    const user = await User.findById(req.user._id)
    const fixedSalary = user.fixedSalary || 0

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
