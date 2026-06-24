import { Router } from "express";
import { prisma } from "../db.js";
import {
  CreateBookSchema,
  UpdateBookSchema,
  ParamIdSchema,
} from "../schemas/bookSchemas.js";
const router = Router();

export const booksRouter = router;

// Get all the books from my database
router.get("/", async (req, res) => {
  const books = await prisma.book.findMany({
    include: {
      owner: {
        select: {
          name: true,
        },
      },
      bookGenres: {
        select: {
          genre: {
            select: {
              name: true,
            },
          },
        },
      },
      comments: {
        select: {
          text: true,
          user: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });

  /*Better usage in client side  */
  const mappedBooks = books.map((book) => ({
    ...book,
    owner: book.owner?.name ?? "Library's Book",
    genres: book.bookGenres.map((g) => g.genre.name),
    comments: book.comments.map((c) => ({
      user: c.user.name,
      text: c.text,
    })),
    bookGenres: undefined,
  }));

  res.json(mappedBooks);
});

//Get book by given id
router.get("/:id", async (req, res) => {
  const { id } = ParamIdSchema.parse(req.params);

  const book = await prisma.book.findUnique({
    where: { id },
    include: {
      owner: {
        select: { name: true },
      },
      bookGenres: {
        select: {
          genre: {
            select: { name: true },
          },
        },
      },
      comments: {
        select: {
          text: true,
          user: {
            select: { name: true },
          },
        },
      },
    },
  });

  if (!book) {
    res.status(404).json({ message: "Book not found" });
    return;
  }

  const mappedBook = {
    ...book,
    owner: book.owner?.name ?? "Library's Book",
    genres: book.bookGenres.map((g) => g.genre.name),
    comments: book.comments.map((c) => ({
      user: c.user.name,
      text: c.text,
    })),
    bookGenres: undefined,
  };

  res.json(mappedBook);
});

//Delete book by given id
router.delete("/:id", async (req, res) => {
  const { id } = ParamIdSchema.parse(req.params);

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    res.status(404).json({ message: "Book not found" });
    return;
  }

  //delete all comments related with this book
  //in other to prevent from conflicts
  await prisma.comment.deleteMany({
    where: { bookId: id },
  });
  //delete all bookGenres related with this book
  await prisma.bookGenre.deleteMany({
    where: { bookId: id },
  });

  //delete the book by its id given from the header
  await prisma.book.delete({
    where: { id },
  });

  res.json({ ok: true });
});

//Creation of book
router.post("/", async (req, res) => {
  //check if the author and title are given from the body
  //validate the length of the title and the author
  const { userId, title, author, genres, image } = CreateBookSchema.parse(
    req.body,
  );

  //create the book using the parameters from the body
  const book = await prisma.book.create({
    data: {
      userId: userId ?? null,
      author,
      title,
      image,
    },
  });

  if (genres && genres.length > 0) {
    for (const genreName of genres) {
      const genre = await prisma.genre.upsert({
        where: { name: genreName },
        update: {},
        create: { name: genreName },
      });
      await prisma.bookGenre.create({
        data: { bookId: book.id, genreId: genre.id },
      });
    }
  }

  res.status(201).json(book);
});

//Update book
router.put("/:id", async (req, res) => {
  const { id } = ParamIdSchema.parse(req.params);

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    res.status(404).json({ message: "Book not found" });
    return;
  }

  const parsedData = UpdateBookSchema.safeParse(req.body);

  if (!parsedData.success) {
    res.status(400).json({ message: parsedData.error });
    return;
  }

  const { title, author, image, genres } = parsedData.data;

  if (genres && genres.length > 0) {
    await prisma.bookGenre.deleteMany({ where: { bookId: id } });

    for (const genreName of genres) {
      const genre = await prisma.genre.upsert({
        where: { name: genreName },
        update: {},
        create: { name: genreName },
      });
      await prisma.bookGenre.create({
        data: { bookId: id, genreId: genre.id },
      });
    }
  }

  const updatedBook = await prisma.book.update({
    where: { id },
    data: {
      ...(title?.trim() && { title }),
      ...(author?.trim() && { author }),
      ...(image?.trim && { image }),
    },
  });

  res.json(updatedBook);
});
