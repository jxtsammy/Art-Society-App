import prisma from "../config/prisma.js";
import { z } from "zod";
import { createNotification } from "../utils/notifications.js";

const commentSchema = z.object({
  text: z.string().min(1).max(500),
});

export const createComment = async (req, res) => {
  const parsed = commentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const postId = req.params.id;
  const userId = req.user.id;

  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) return res.status(404).json({ error: "Post not found" });

  const comment = await prisma.comment.create({
    data: { userId, postId, text: parsed.data.text },
    include: { user: { select: { id: true, username: true, avatarUrl: true } } },
  });

  if (post.userId !== userId) {
    await createNotification({
      userId: post.userId,
      fromUserId: userId,
      type: "comment",
      postId,
    });
  }

  res.status(201).json(comment);
};

export const getPostComments = async (req, res) => {
  const { cursor } = req.query;

  const comments = await prisma.comment.findMany({
    where: { postId: req.params.id },
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: { user: { select: { id: true, username: true, avatarUrl: true } } },
  });

  res.json(comments);
};

export const deleteComment = async (req, res) => {
  const comment = await prisma.comment.findUnique({ where: { id: req.params.id } });

  if (!comment) return res.status(404).json({ error: "Comment not found" });
  if (comment.userId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized to delete this comment" });
  }

  await prisma.comment.delete({ where: { id: req.params.id } });
  res.status(204).send();
};