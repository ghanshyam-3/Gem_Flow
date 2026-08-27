import express from "express"
import { Op } from "sequelize"
import Diamond from "../models/Diamond.js"
import User from "../models/User.js"

const router = express.Router()

// Get marketplace diamonds (public)
router.get("/", async (req, res) => {
  try {
    const { color, clarity, minCarat, maxCarat, minPrice, maxPrice } = req.query
    const query = { status: "marketplace" }

    // Apply filters
    if (color) query.color = color
    if (clarity) query.clarity = clarity

    if (minCarat || maxCarat) {
      query.carat = {}
      if (minCarat) query.carat[Op.gte] = Number.parseFloat(minCarat)
      if (maxCarat) query.carat[Op.lte] = Number.parseFloat(maxCarat)
    }

    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price[Op.gte] = Number.parseFloat(minPrice)
      if (maxPrice) query.price[Op.lte] = Number.parseFloat(maxPrice)
    }

    const diamonds = await Diamond.findAll({
      where: query,
      include: [{ model: User, as: "addedByUser", attributes: ["firstName", "lastName"] }],
      order: [["createdAt", "DESC"]],
    })

    res.json(diamonds)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get single diamond details
router.get("/:id", async (req, res) => {
  try {
    const diamond = await Diamond.findOne({
      where: {
        id: req.params.id,
        status: "marketplace",
      },
      include: [{ model: User, as: "addedByUser", attributes: ["firstName", "lastName"] }],
    })

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    res.json(diamond)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
