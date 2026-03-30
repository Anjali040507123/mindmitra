import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    taskName: { type: String, required: true },
    category: { type: String, default: "general", index: true },
    status: { type: String, enum: ["pending", "scheduled", "done", "skipped"], default: "scheduled", index: true },
    scheduledDate: { type: Date, default: null, index: true },
  },
  { timestamps: true }
);

taskSchema.index({ userId: 1, scheduledDate: -1 });

export const Task = mongoose.model("Task", taskSchema);

