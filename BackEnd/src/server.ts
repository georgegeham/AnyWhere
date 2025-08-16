import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express from "express";
import { connectDB } from "./config/db";
import bcrypt from "bcrypt";
import announcementRoutes from "./routes/announcement";
import quizRoutes from "./routes/quiz";
import Users from "./models/Users";
import userRoutes from "./routes/user";
const app = express();

app.use(cors());

app.use(express.json());
app.use("/announcement", announcementRoutes);
app.use("/quiz", quizRoutes);
app.use("/login", userRoutes);
app.get("/", (req, res, next) => {
  res.send("Hello From my Server");
});
connectDB().then(async () => {
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});
