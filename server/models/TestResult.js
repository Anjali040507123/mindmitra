import mongoose from "mongoose";

const testResultSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    testType: { type: String, required: true, index: true },
    score: { type: Number, required: true },
  },
  { timestamps: true }
);

testResultSchema.index({ userId: 1, createdAt: -1 });

export const TestResult = mongoose.model("TestResult", testResultSchema);

