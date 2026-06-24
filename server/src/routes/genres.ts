import { Router } from "express";
import { prisma } from "../db.js";

const router = Router();

export const genresRouter = router;

// Get all the books from my database
router.get("/", async (req, res) => {
  const genres = await prisma.genre.findMany();
  res.json(genres);
});
