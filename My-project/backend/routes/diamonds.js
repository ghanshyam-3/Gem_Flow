import express from "express"
import QRCode from "qrcode"
import Diamond from "../models/Diamond.js"
import { authenticate, authorize } from "../middleware/auth.js"

const router = express.Router()

// Get all diamonds (public - only marketplace diamonds)
router.get("/public", async (req, res) => {
  try {
    const diamonds = await Diamond.find({ status: "marketplace" })
      .populate("addedBy", "firstName lastName")
      .sort({ createdAt: -1 })

    res.json(diamonds)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get all diamonds (authenticated)
router.get("/", authenticate, async (req, res) => {
  try {
    const { status, role } = req.query
    const query = {}

    if (status) {
      query.status = status
    }

    // Filter based on user role
    if (req.user.role === "employee") {
      query.currentWorkerId = req.user._id
    }

    const diamonds = await Diamond.find(query)
      .populate("addedBy", "firstName lastName")
      .populate("currentWorkerId", "firstName lastName")
      .sort({ createdAt: -1 })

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
    const existingDiamond = await Diamond.findOne({ diamondId })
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

    const diamond = new Diamond({
      diamondId,
      name,
      carat,
      color,
      clarity,
      price: price || 0,
      description,
      qrCode,
      addedBy: req.user._id,
      // include status/currentWorkerId only if provided so model defaults remain when omitted
      ...(status ? { status } : {}),
      ...(currentWorkerId ? { currentWorkerId } : {}),
    })

    await diamond.save()
    await diamond.populate("addedBy", "firstName lastName")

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
    const diamond = await Diamond.findById(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    if (diamond.status !== "in_stock") {
      return res.status(400).json({ message: "Diamond is not in stock" })
    }

    diamond.status = "approve_for_polish"
    await diamond.save()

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
    const diamond = await Diamond.findById(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    if (diamond.status !== "done") {
      return res.status(400).json({ message: "Diamond polishing is not complete" })
    }

    diamond.status = "marketplace"
    diamond.price = price
    diamond.currentWorkerId = null
    await diamond.save()

    res.json({
      message: "Diamond moved to marketplace",
      diamond,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Update diamond
router.patch("/:id", authenticate, authorize("owner"), async (req, res) => {
  try {
    const diamond = await Diamond.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("addedBy", "firstName lastName")

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    res.json({
      message: "Diamond updated successfully",
      diamond,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Delete diamond (Owner only)
router.delete("/:id", authenticate, authorize("owner"), async (req, res) => {
  try {
    const diamond = await Diamond.findByIdAndDelete(req.params.id)

    if (!diamond) {
      return res.status(404).json({ message: "Diamond not found" })
    }

    res.json({ message: "Diamond deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

export default router
