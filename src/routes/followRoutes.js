import { Router } from "express";
import { followUser, unfollowUser, getFollowers, getFollowing } from "../controllers/followController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/:id/follow", authMiddleware, followUser);
router.delete("/:id/follow", authMiddleware, unfollowUser);
router.get("/:id/followers", getFollowers);   // public
router.get("/:id/following", getFollowing);   // public

export default router;