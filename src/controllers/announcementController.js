import prisma from "../config/prisma.js";
import { z } from "zod";

const createAnnouncementSchema = z.object({
  content: z.string().min(1).max(2000),
  department: z.string().min(1),
  imageUrl: z.string().url().optional(),
});

export const createAnnouncement = async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });

  if (!user || user.userType !== "Lecturer") {
    return res.status(403).json({ error: "Only lecturers can post announcements" });
  }

  if (user.verificationStatus !== "verified") {
    return res.status(403).json({ error: "Your lecturer account must be verified before you can post announcements" });
  }

  const parsed = createAnnouncementSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const announcement = await prisma.announcement.create({
    data: {
      authorId: req.user.id,
      department: parsed.data.department,
      content: parsed.data.content,
      imageUrl: parsed.data.imageUrl,
    },
  });

  res.status(201).json(announcement);
};

export const getAnnouncements = async (req, res) => {
  const { department, cursor } = req.query;

  const announcements = await prisma.announcement.findMany({
    where: department && department !== "All" ? { department } : undefined,
    take: 20,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, username: true, avatarUrl: true, department: true } },
    },
  });

  const nextCursor = announcements.length === 20 ? announcements[announcements.length - 1].id : null;

  res.json({ announcements, nextCursor });
};
