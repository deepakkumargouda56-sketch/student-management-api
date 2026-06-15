import express from "express";
import studentRoutes from "./routes/studentRoutes";
import authRoutes from "./routes/authRoutes";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Student Management API Running");
});

app.use("/students", studentRoutes);
app.use("/auth", authRoutes);

export default app;