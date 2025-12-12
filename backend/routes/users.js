import express from "express"
import User from "../models/User.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

// Get all users (Owner and Manager only)
router.get("/", authenticate, authorize("owner", "manager"), async (req, res) => {
  try {
    const { role } = req.query
    const query = {}

    if (role) {
      query.role = role
    }

    const users = await User.find(query).select("-password")
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get employees (for assignment)
router.get("/employees", authenticate, authorize("manager"), async (req, res) => {
  try {
    const employees = await User.find({ role: "employee", isActive: true }).select("firstName lastName username email")

    res.json(employees)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Update user (Owner only)
router.patch("/:id", authenticate, authorize("owner"), async (req, res) => {
  try {
    const { fixedSalary, isActive } = req.body

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { fixedSalary, isActive },
      { new: true, runValidators: true },
    ).select("-password")

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json({
      message: "User updated successfully",
      user,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
