import { Router } from "express";
import { createPost, getPost, getAllPosts, getUserPosts, deletePost } from "../controllers/postController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { postLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/", authMiddleware, postLimiter, createPost);
router.get("/", authMiddleware, getAllPosts);
router.get("/:id", getPost);
router.get("/user/:id", getUserPosts);
router.delete("/:id", authMiddleware, deletePost);

export default router;
