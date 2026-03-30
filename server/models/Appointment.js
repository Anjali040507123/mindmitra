import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    specialistId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    date: { type: Date, required: true, index: true },
    status: { type: String, enum: ["requested", "confirmed", "rejected", "completed", "cancelled"], default: "requested", index: true },
  },
  { timestamps: true }
);

appointmentSchema.index({ specialistId: 1, date: -1 });

export const Appointment = mongoose.model("Appointment", appointmentSchema);

