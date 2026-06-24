import { z } from "zod";

export const config = z
  .object({
    VITE_API_URL: z.string(),
  })
  .transform((input) => ({
    apiUrl: input.VITE_API_URL,
  }))
  .parse(import.meta.env);
