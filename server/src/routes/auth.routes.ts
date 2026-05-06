import { Router } from "express";
import { register, login, getMe } from "../controllers/auth.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();

// Public
router.post("/register", register);
router.post("/login", login);

// Protected
router.get("/me", authMiddleware, getMe);

export default router;
