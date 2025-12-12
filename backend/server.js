import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.js"
import diamondRoutes from "./routes/diamonds.js"
import userRoutes from "./routes/users.js"
import polishingRoutes from "./routes/polishing.js"
import analyticsRoutes from "./routes/analytics.js"
import marketplaceRoutes from "./routes/marketplace.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/diamonds", diamondRoutes)
app.use("/api/users", userRoutes)
app.use("/api/polishing", polishingRoutes)
app.use("/api/analytics", analyticsRoutes)
app.use("/api/marketplace", marketplaceRoutes)

// Basic route
app.get("/", (req, res) => {
  res.json({ message: "Diamond Management System API" })
})

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    family: 4 // Force IPv4
  })
  .then(() => {
    console.log("Connected to MongoDB")
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error)
  })
