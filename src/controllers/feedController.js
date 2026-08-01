import prisma from "../config/prisma.js";

export const getFeed = async (req, res) => {
  const userId = req.user.id;
  const { cursor } = req.query;

  const following = await prisma.follow.findMany({
    where: { followerId: userId },
    select: { followingId: true },
  });
  const followingIds = following.map((f) => f.followingId);

  // include the user's own posts in their feed, like Instagram does
  followingIds.push(userId);

  const posts = await prisma.post.findMany({
    where: { userId: { in: followingIds } },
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
