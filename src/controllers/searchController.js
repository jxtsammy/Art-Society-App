import prisma from "../config/prisma.js";

export const searchUsers = async (req, res) => {
  const { q } = req.query;

  if (!q || q.trim().length === 0) {
    return res.json([]);
  }

  const users = await prisma.user.findMany({
    where: {
      username: { contains: q, mode: "insensitive" },
    },
    select: {
      id: true,
      username: true,
      avatarUrl: true,
      followerCount: true,
    },
    take: 20,
  });

  res.json(users);
};
