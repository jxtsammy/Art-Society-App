import prisma from "../config/prisma.js";
import { createNotification } from "../utils/notifications.js";

export const likePost = async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) return res.status(404).json({ error: "Post not found" });

  try {
    const like = await prisma.like.create({
      data: { userId, postId },
    });

    if (post.userId !== userId) {
      await createNotification({
        userId: post.userId,       // who receives the notification
        fromUserId: userId,        // who caused it
        type: "like",
        postId,
      });
    }

    res.status(201).json(like);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "Already liked this post" });
    }
    throw err;
  }
};

export const unlikePost = async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  await prisma.like.deleteMany({ where: { userId, postId } });
  res.status(204).send();
};

export const getPostLikes = async (req, res) => {
  const { cursor } = req.query;

  const likes = await prisma.like.findMany({
    where: { postId: req.params.id },
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: { user: { select: { id: true, username: true, avatarUrl: true } } },
  });

  res.json(likes.map((l) => l.user));
};