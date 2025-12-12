import mongoose from "mongoose"

const diamondSchema = new mongoose.Schema(
  {
    diamondId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    carat: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      required: true,
      enum: [
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
      ],
    },
    clarity: {
      type: String,
      required: true,
      enum: ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2", "I1", "I2", "I3"],
    },
    status: {
      type: String,
      enum: ["in_stock", "approve_for_polish", "assigned", "done", "marketplace"],
      default: "in_stock",
    },
    currentWorkerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    price: {
      type: Number,
      default: 0,
    },
    images: [
      {
        type: String,
      },
    ],
    description: {
      type: String,
    },
    qrCode: {
      type: String,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.model("Diamond", diamondSchema)
