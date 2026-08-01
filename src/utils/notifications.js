import prisma from "../config/prisma.js";

export const createNotification = async ({ userId, fromUserId, type, postId }) => {
  return prisma.notification.create({
    data: { userId, fromUserId, type, postId },
  });
};