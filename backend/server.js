import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
})
import express from "express";
import cors from "cors";
import marketRoutes from "./routes/marketRoutes.js";
import { connectDB } from "./config/db.js";
const app = express();
app.use(cors());
app.use(express.json());

 connectDB();
app.use("/api/market", marketRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

