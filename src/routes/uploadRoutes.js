import { Router } from "express";
import { getUploadSignature } from "../controllers/uploadController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/signature", authMiddleware, getUploadSignature);

export default router;

