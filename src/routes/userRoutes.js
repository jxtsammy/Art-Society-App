import { Router } from "express";
import { getProfile, updateProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/:id", getProfile);
router.patch("/me", authMiddleware, updateProfile);

export default router;