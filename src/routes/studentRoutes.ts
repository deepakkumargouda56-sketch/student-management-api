import express from "express";
import { verifyToken } from "../middlewares/authMiddleware";
import {
  getStudents,
  createStudent,
  getStudentById,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController";

const router = express.Router();

router.get("/", verifyToken, getStudents);
router.post("/", verifyToken, createStudent);
router.get("/:id", verifyToken, getStudentById);
router.put("/:id", verifyToken, updateStudent);
router.delete("/:id", verifyToken, deleteStudent);

export default router;