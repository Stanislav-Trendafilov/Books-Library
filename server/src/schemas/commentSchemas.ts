import {z} from "zod";

export const CreateCommentSchema = z.object({
  userId: z.coerce.number(),
  bookId: z.coerce.number(),
  text: z.string(),
});
