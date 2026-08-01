import { Router } from "express";
import { createComment, getPostComments, deleteComment } from "../controllers/commentController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/:id/comments", authMiddleware, createComment);
router.get("/:id/comments", getPostComments);
router.delete("/comments/:id", authMiddleware, deleteComment);
export default router;