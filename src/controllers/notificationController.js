import prisma from "../config/prisma.js";

export const getNotifications = async (req, res) => {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
    take: 30,
    include: { fromUser: { select: { id: true, username: true, avatarUrl: true } } },
  });

  res.json(notifications);
};

export const markAsRead = async (req, res) => {
  await prisma.notification.updateMany({
    where: { userId: req.user.id, read: false },
    data: { read: true },
  });

  res.status(204).send();
};