import { z } from "zod";

export const ParamIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const CreateBookSchema = z.object({
  userId: z.coerce.number().optional(),
  title: z.string().min(1).max(255),
  author: z.string().min(1).max(255),
  genres: z.string().array().optional(),
  image: z.string(),
});

export const UpdateBookSchema = z
  .object({
    title: z.string().min(1).max(255).optional(),
    author: z.string().min(1).max(255).optional(),
    genres: z.string().array().optional(),
    image: z.string().optional(),
  })
  .refine(
    (data) =>
      data.title !== undefined ||
      data.author !== undefined ||
      data.genres !== undefined ||
      data.image !== undefined,
    {
      message: "At least one field required",
    },
  );
