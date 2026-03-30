import mongoose from "mongoose";

const taskCompletionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true, index: true },
    completionStatus: { type: Boolean, default: false, index: true },
    streak: { type: Number, default: 0 },
  },
  { timestamps: true }
);

taskCompletionSchema.index({ userId: 1, taskId: 1 }, { unique: true });

export const TaskCompletion = mongoose.model("TaskCompletion", taskCompletionSchema);

