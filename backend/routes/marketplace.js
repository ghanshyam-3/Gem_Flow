import express from "express"
import Diamond from "../models/Diamond.js"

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
      if (minCarat) query.carat.$gte = Number.parseFloat(minCarat)
      if (maxCarat) query.carat.$lte = Number.parseFloat(maxCarat)
    }
    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = Number.parseFloat(minPrice)
      if (maxPrice) query.price.$lte = Number.parseFloat(maxPrice)
    }

    const diamonds = await Diamond.find(query).populate("addedBy", "firstName lastName").sort({ createdAt: -1 })

    res.json(diamonds)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get single diamond details
router.get("/:id", async (req, res) => {
  try {
    const diamond = await Diamond.findOne({
      _id: req.params.id,
      status: "marketplace",
    }).populate("addedBy", "firstName lastName")

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    res.json(diamond)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
