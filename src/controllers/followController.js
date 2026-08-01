import prisma from "../config/prisma.js";
import { createNotification } from "../utils/notifications.js";

export const followUser = async (req, res) => {
  const followingId = req.params.id;
  const followerId = req.user.id;

  if (followingId === followerId) {
    return res.status(400).json({ error: "You cannot follow yourself" });
  }

  const targetUser = await prisma.user.findUnique({ where: { id: followingId } });
  if (!targetUser) {
    return res.status(404).json({ error: "User not found" });
  }

  try {
    const follow = await prisma.follow.create({
      data: { followerId, followingId },
    });

    await createNotification({ userId: followingId, fromUserId: followerId, type: "follow" });

    res.status(201).json(follow);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "Already following this user" });
    }
    throw err;
  }
};

export const unfollowUser = async (req, res) => {
  const followingId = req.params.id;
  const followerId = req.user.id;

  await prisma.follow.deleteMany({
    where: { followerId, followingId },
  });

  res.status(204).send();
};

export const getFollowers = async (req, res) => {
  const { cursor } = req.query;

  const followers = await prisma.follow.findMany({
    where: { followingId: req.params.id },
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: {
      follower: { select: { id: true, username: true, avatarUrl: true } },
    },
  });

  res.json(followers.map((f) => f.follower));
};

export const getFollowing = async (req, res) => {
  const { cursor } = req.query;

  const following = await prisma.follow.findMany({
    where: { followerId: req.params.id },
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: {
      following: { select: { id: true, username: true, avatarUrl: true } },
    },
  });

  res.json(following.map((f) => f.following));
};
