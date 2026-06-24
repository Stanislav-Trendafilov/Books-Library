import { z } from "zod";

export const ParamIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const LogUserSchema = z.object({
  email: z.string(),
  password: z.string(),
});

export const CreateUserSchema = z.object({
  name: z.string().min(1).max(255),
  email: z.string().min(1).max(255),
  password: z.string().min(1).max(255),
});

export const UpdateUserSchema = z
  .object({
    name: z.string().min(1).max(255).optional(),
    email: z.string().min(1).max(255).optional(),
  })
  .refine((data) => data.name !== undefined || data.email !== undefined, {
    message: "At least one field required",
  });
