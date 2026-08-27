import express from "express"
import QRCode from "qrcode"
import Diamond from "../models/Diamond.js"
import User from "../models/User.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

const diamondIncludes = [
  { model: User, as: "addedByUser", attributes: ["firstName", "lastName"] },
  { model: User, as: "currentWorker", attributes: ["firstName", "lastName"] },
]

// Get all diamonds (public - only marketplace diamonds)
router.get("/public", async (req, res) => {
  try {
    const diamonds = await Diamond.findAll({
      where: { status: "marketplace" },
      include: [{ model: User, as: "addedByUser", attributes: ["firstName", "lastName"] }],
      order: [["createdAt", "DESC"]],
    })

    res.json(diamonds)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get all diamonds (authenticated)
router.get("/", authenticate, async (req, res) => {
  try {
    const { status } = req.query
    const query = {}

    if (status) {
      query.status = status
    }

    // Filter based on user role
    if (req.user.role === "employee") {
      query.currentWorkerId = req.user.id
    }

    const diamonds = await Diamond.findAll({
      where: query,
      include: diamondIncludes,
      order: [["createdAt", "DESC"]],
    })

    res.json(diamonds)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Add new diamond (Owner only)
router.post("/", authenticate, authorize("owner"), async (req, res) => {
  try {
    const { diamondId, name, carat, color, clarity, price, description, status, currentWorkerId } = req.body

    // Check if diamond ID already exists
    const existingDiamond = await Diamond.findOne({ where: { diamondId } })
    if (existingDiamond) {
      return res.status(400).json({ message: "Diamond ID already exists" })
    }

    // Generate QR code
    const qrCodeData = JSON.stringify({
      diamondId,
      name,
      carat,
      color,
      clarity,
    })
    const qrCode = await QRCode.toDataURL(qrCodeData)

    const newDiamond = await Diamond.create({
      diamondId,
      name,
      carat,
      color,
      clarity,
      price: price || 0,
      description,
      qrCode,
      addedBy: req.user.id,
      ...(status ? { status } : {}),
      ...(currentWorkerId ? { currentWorkerId } : {}),
    })

    const diamond = await Diamond.findByPk(newDiamond.id, {
      include: [{ model: User, as: "addedByUser", attributes: ["firstName", "lastName"] }],
    })

    res.status(201).json({
      message: "Diamond added successfully",
      diamond,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Approve diamond for polish (Owner only)
router.patch("/:id/approve", authenticate, authorize("owner"), async (req, res) => {
  try {
    const diamond = await Diamond.findByPk(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    if (diamond.status !== "in_stock") {
      return res.status(400).json({ message: "Diamond is not in stock" })
    }

    await diamond.update({ status: "approve_for_polish" })

    res.json({
      message: "Diamond approved for polishing",
      diamond,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Move diamond to marketplace (Owner only)
router.patch("/:id/marketplace", authenticate, authorize("owner"), async (req, res) => {
  try {
    const { price } = req.body
    const diamond = await Diamond.findByPk(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    if (diamond.status !== "done" && diamond.status !== "in_stock") {
      return res.status(400).json({ message: "Diamond polishing is not complete or in stock" })
    }

    await diamond.update({
      status: "marketplace",
      price: Number.parseFloat(price) || 0,
      currentWorkerId: null,
    })

    const updatedDiamond = await Diamond.findByPk(diamond.id, {
      include: diamondIncludes,
    })

    res.json({
      message: "Diamond moved to marketplace",
      diamond: updatedDiamond,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Update diamond
router.patch("/:id", authenticate, authorize("owner"), async (req, res) => {
  try {
    const diamond = await Diamond.findByPk(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    await diamond.update(req.body)

    const updatedDiamond = await Diamond.findByPk(diamond.id, {
      include: [{ model: User, as: "addedByUser", attributes: ["firstName", "lastName"] }],
    })

    res.json({
      message: "Diamond updated successfully",
      diamond: updatedDiamond,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Delete diamond (Owner only)
router.delete("/:id", authenticate, authorize("owner"), async (req, res) => {
  try {
    const diamond = await Diamond.findByPk(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    await diamond.destroy()

    res.json({ message: "Diamond deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
