import mongoose from "mongoose"

const polishingRecordSchema = new mongoose.Schema(
  {
    recordId: {
      type: String,
      required: true,
      unique: true,
    },
    diamondId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Diamond",
      required: true,
    },
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
    },
    perPolishPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["assigned", "in_progress", "completed"],
      default: "assigned",
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.model("PolishingRecord", polishingRecordSchema)
