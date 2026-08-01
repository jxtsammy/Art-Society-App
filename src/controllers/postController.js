import prisma from "../config/prisma.js";
import { createPostSchema } from "../utils/validation.js";

export const createPost = async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });

  if (user && user.userType === "Lecturer") {
    return res.status(403).json({ error: "Lecturers cannot post to the Community feed. Use Announcements instead." });
  }

  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const post = await prisma.post.create({
    data: {
      userId: req.user.id,       // from JWT, never trust client-sent userId
      mediaUrl: parsed.data.mediaUrl,
      caption: parsed.data.caption,
    },
  });

  res.status(201).json(post);
};

export const getPost = async (req, res) => {
  const post = await prisma.post.findUnique({
    where: { id: req.params.id },
    include: {
      user: { select: { id: true, username: true, avatarUrl: true } },
      _count: { select: { likes: true, comments: true } },
    },
  });

  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
};

export const getUserPosts = async (req, res) => {
  const { cursor } = req.query;

  const posts = await prisma.post.findMany({
    where: { userId: req.params.id },
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { likes: true, comments: true } } },
  });

  res.json(posts);
};

export const getAllPosts = async (req, res) => {
  const { cursor } = req.query;
  const userId = req.user.id;

  const posts = await prisma.post.findMany({
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, username: true, avatarUrl: true } },
      _count: { select: { likes: true, comments: true } },
      likes: { where: { userId }, select: { id: true }, take: 1 },
    },
  });

  const formatted = posts.map((post) => ({
    id: post.id,
    mediaUrl: post.mediaUrl,
    caption: post.caption,
    createdAt: post.createdAt,
    user: post.user,
    likeCount: post._count.likes,
    commentCount: post._count.comments,
    isLikedByMe: post.likes.length > 0,
  }));

  const nextCursor = posts.length === 20 ? posts[posts.length - 1].id : null;

  res.json({ posts: formatted, nextCursor });
};

export const deletePost = async (req, res) => {
  const post = await prisma.post.findUnique({ where: { id: req.params.id } });

  if (!post) return res.status(404).json({ error: "Post not found" });
  if (post.userId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized to delete this post" });
  }

  await prisma.post.delete({ where: { id: req.params.id } });
  res.status(204).send();
};