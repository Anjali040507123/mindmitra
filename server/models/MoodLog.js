import mongoose from "mongoose";

const moodLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    text: { type: String, default: "" },
    detectedMood: { type: String, default: "neutral", index: true },
    stressLevel: { type: Number, min: 0, max: 10, default: 0 },
    source: { type: String, enum: ["emoji", "text", "chat", "journal", "system"], default: "text" },
  },
  { timestamps: true }
);

moodLogSchema.index({ userId: 1, createdAt: -1 });

export const MoodLog = mongoose.model("MoodLog", moodLogSchema);

