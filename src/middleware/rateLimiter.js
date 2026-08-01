import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many attempts, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

export const postLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: "You're posting too fast, slow down" },
  standardHeaders: true,
  legacyHeaders: false,
});
