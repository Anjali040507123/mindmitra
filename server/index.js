import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
import authRoutes from "./routes/authRoutes.js";

app.use(express.json()); // IMPORTANT
app.use("/api/auth", authRoutes);
// ✅ correct function name
connectDB();

const app = express();
app.get("/", (req, res) => {
  res.send("API Running");
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});