import { Router } from "express";
import { likePost, unlikePost, getPostLikes } from "../controllers/likeController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/:id/like", authMiddleware, likePost);
router.delete("/:id/like", authMiddleware, unlikePost);
router.get("/:id/likes", getPostLikes);
export default router;