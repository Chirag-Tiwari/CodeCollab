import { Router } from "express";
import {
  getCodes,
  getCodeById,
  saveCode,
  updateCode,
  deleteCode,
} from "../controllers/code.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();

// All code routes are protected
router.use(authMiddleware);

router.get("/", getCodes);
router.get("/:id", getCodeById);
router.post("/", saveCode);
router.put("/:id", updateCode);
router.delete("/:id", deleteCode);

export default router;
