import { Router } from "express";
import { prisma } from "../db.js";
import { CreateCommentSchema } from "../schemas/commentSchemas.js";

const router = Router();

export const commentsRouter = router;

router.post("/", async (req, res) => {
  const { userId, bookId, text } = CreateCommentSchema.parse(req.body);

  const comment = await prisma.comment.create({
    data: {
      userId,
      bookId,
      text,
    },
  });

  res.status(201).json(comment);
});
