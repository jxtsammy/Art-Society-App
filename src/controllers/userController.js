import prisma from "../config/prisma.js";

export const getProfile = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    select: {
      id: true,
      username: true,
      bio: true,
      avatarUrl: true,
      createdAt: true,
      _count: { select: { posts: true } },
      // followers/following counts come in Phase 3
    },
  });

  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
};

export const updateProfile = async (req, res) => {
  const { bio, avatarUrl } = req.body;

  const updated = await prisma.user.update({
    where: { id: req.user.id },  // always the logged-in user, never req.params.id
    data: { bio, avatarUrl },
  });

  res.json(updated);
};