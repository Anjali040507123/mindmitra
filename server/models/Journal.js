import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    content: { type: String, required: true },
    sentimentScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

journalSchema.index({ userId: 1, createdAt: -1 });

export const Journal = mongoose.model("Journal", journalSchema);

