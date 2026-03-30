import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    specialistId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    notes: { type: String, required: true },
  },
  { timestamps: true }
);

reportSchema.index({ specialistId: 1, createdAt: -1 });

export const Report = mongoose.model("Report", reportSchema);

