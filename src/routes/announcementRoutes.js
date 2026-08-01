import { Router } from "express";
import { createAnnouncement, getAnnouncements } from "../controllers/announcementController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", authMiddleware, createAnnouncement);
router.get("/", authMiddleware, getAnnouncements);

export default router;
