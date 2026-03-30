import mongoose from "mongoose";

const healthHistorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true, unique: true },
    pastMentalHealthIssues: { type: String, default: "" },
    stressHistory: { type: String, default: "" },
    anxietyDepressionHistory: { type: String, default: "" },
    therapyHistory: { type: String, default: "" },
    medicationHistory: { type: String, default: "" },
    sleepPattern: { type: String, default: "" },
    lifestyleHabits: { type: String, default: "" },
    majorLifeEvents: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export const HealthHistory = mongoose.model("HealthHistory", healthHistorySchema);

