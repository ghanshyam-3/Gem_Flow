import express from "express"
import { fn, col, QueryTypes } from "sequelize"
import sequelize from "../config/db.js"
import Diamond from "../models/Diamond.js"
import PolishingRecord from "../models/PolishingRecord.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

// Get analytics dashboard (Owner only)
router.get("/dashboard", authenticate, authorize("owner"), async (req, res) => {
  try {
    // Total diamonds by status
    const rawDiamondStats = await Diamond.findAll({
      attributes: [
        ["status", "_id"],
        [fn("COUNT", col("id")), "count"],
      ],
      group: ["status"],
      raw: true,
    })

    const diamondStats = rawDiamondStats.map((item) => ({
      _id: item._id,
      count: Number(item.count),
    }))

    // Total polishing records
    const totalPolishingJobs = await PolishingRecord.count()
    const completedJobs = await PolishingRecord.count({ where: { status: "completed" } })

    // Employee performance
    const rawEmployeePerformance = await sequelize.query(
      `SELECT 
        p.employeeId AS _id,
        CONCAT(u.firstName, ' ', u.lastName) AS employeeName,
        COUNT(p.id) AS completedJobs,
        SUM(p.perPolishPrice) AS totalEarnings
      FROM polishing_records p
      JOIN users u ON p.employeeId = u.id
      WHERE p.status = 'completed'
      GROUP BY p.employeeId, u.firstName, u.lastName
      ORDER BY completedJobs DESC`,
      { type: QueryTypes.SELECT }
    )

    const employeePerformance = rawEmployeePerformance.map((item) => ({
      _id: item._id,
      employeeName: item.employeeName,
      completedJobs: Number(item.completedJobs),
      totalEarnings: Number(item.totalEarnings),
    }))

    // Monthly polishing data
    const startOfYear = new Date(new Date().getFullYear(), 0, 1)
    const rawMonthlyData = await sequelize.query(
      `SELECT 
        MONTH(createdAt) AS month,
        YEAR(createdAt) AS year,
        COUNT(*) AS totalJobs,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completedJobs
      FROM polishing_records
      WHERE createdAt >= :startOfYear
      GROUP BY YEAR(createdAt), MONTH(createdAt)
      ORDER BY month ASC`,
      {
        replacements: { startOfYear },
        type: QueryTypes.SELECT,
      }
    )

    const monthlyData = rawMonthlyData.map((row) => ({
      _id: {
        month: Number(row.month),
        year: Number(row.year),
      },
      totalJobs: Number(row.totalJobs),
      completedJobs: Number(row.completedJobs),
    }))

    // Revenue from marketplace
    const rawMarketplace = await Diamond.findAll({
      where: { status: "marketplace" },
      attributes: [
        [fn("SUM", col("price")), "totalRevenue"],
        [fn("COUNT", col("id")), "totalDiamonds"],
      ],
      raw: true,
    })

    const marketplaceRevenue = {
      totalRevenue: Number(rawMarketplace[0]?.totalRevenue || 0),
      totalDiamonds: Number(rawMarketplace[0]?.totalDiamonds || 0),
    }

    res.json({
      diamondStats,
      totalPolishingJobs,
      completedJobs,
      employeePerformance,
      monthlyData,
      marketplaceRevenue,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
