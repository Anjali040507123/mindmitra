import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, enum: ["article", "video"], required: true, index: true },
    url: { type: String, default: "" },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true }
);

resourceSchema.index({ type: 1, createdAt: -1 });

export const Resource = mongoose.model("Resource", resourceSchema);

