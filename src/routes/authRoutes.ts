import express from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/authController";
import { verifyToken } from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected user data",
    user: (req as any).user,
  });
});

export default router;