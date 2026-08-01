import { z } from "zod";

export const createPostSchema = z.object({
  mediaUrl: z.string().url(),
  caption: z.string().max(2200).optional(), // Instagram's real caption limit
});

export const registerSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.string().email().refine(
    (val) => {
      const lower = val.toLowerCase();
      return lower.endsWith("@st.knust.edu.gh") || lower.endsWith("@knust.edu.gh");
    },
    { message: "Email must be a valid KNUST email (@st.knust.edu.gh for students, @knust.edu.gh for lecturers)" }
  ),
  password: z.string().min(8),
  idCardUrl: z.string().url({ message: "A photo of your school ID card is required" }),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});