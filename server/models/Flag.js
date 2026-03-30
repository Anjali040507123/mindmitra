import mongoose from "mongoose";

const flagSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    reason: { type: String, required: true },
    flaggedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    count: { type: Number, default: 1 },
    reviewed: { type: Boolean, default: false, index: true },
    escalated: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

flagSchema.index({ userId: 1, createdAt: -1 });

export const Flag = mongoose.model("Flag", flagSchema);

