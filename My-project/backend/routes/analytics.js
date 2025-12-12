import express from "express"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

// Get analytics dashboard (Owner only)
router.get("/dashboard", authenticate, authorize("owner"), async (req, res) => {
  try {
    // Total diamonds by status
    const diamondStats = await Diamond.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ])

    // Total polishing records
    const totalPolishingJobs = await PolishingRecord.countDocuments()
    const completedJobs = await PolishingRecord.countDocuments({ status: "completed" })

    // Employee performance
    const employeePerformance = await PolishingRecord.aggregate([
      {
        $match: { status: "completed" },
      },
      {
        $group: {
          _id: "$employeeId",
          completedJobs: { $sum: 1 },
          totalEarnings: { $sum: "$perPolishPrice" },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "employee",
        },
      },
      {
        $unwind: "$employee",
      },
      {
        $project: {
          employeeName: { $concat: ["$employee.firstName", " ", "$employee.lastName"] },
          completedJobs: 1,
          totalEarnings: 1,
        },
      },
      {
        $sort: { completedJobs: -1 },
      },
    ])

    // Monthly polishing data
    const monthlyData = await PolishingRecord.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().getFullYear(), 0, 1),
          },
        },
      },
      {
        $group: {
          _id: {
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" },
          },
          totalJobs: { $sum: 1 },
          completedJobs: {
            $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
          },
        },
      },
      {
        $sort: { "_id.month": 1 },
      },
    ])

    // Revenue from marketplace
    const marketplaceRevenue = await Diamond.aggregate([
      {
        $match: { status: "marketplace" },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$price" },
          totalDiamonds: { $sum: 1 },
        },
      },
    ])

    res.json({
      diamondStats,
      totalPolishingJobs,
      completedJobs,
      employeePerformance,
      monthlyData,
      marketplaceRevenue: marketplaceRevenue[0] || { totalRevenue: 0, totalDiamonds: 0 },
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
