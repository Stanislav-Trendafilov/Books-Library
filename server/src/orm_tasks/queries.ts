import {
  type Book,
  type Comment,
  type Genre,
  type User,
} from "../../generated/prisma/client.js";
import {prisma} from "../db.js"

/**
 * Implement the following functions by providing appropriate arguments and return types
 */

// Users

/**
 * Registers a new user in the database
 */
async function registerUser(
  inputName: string,
  inputEmail: string,
  inputPassword: string,
) {
  await prisma.user.create({
    data: { name: inputName, email: inputEmail, password: inputPassword },
  });
}

/**
 * Finds a user by ther email
 */
async function findUserByEmail(inputEmail: string) {
  return await prisma.user.findUnique({ where: { email: inputEmail } });
}

// ========================================================================================================================

// Books

/**
 * Creates a book and "connect"s it with a given array of genre names.
 * If a genre does not exist it is created
 *
 * @returns the newly created book
 */
async function createBook(
  inputAuthor: string,
  inputTitle: string,
  genres: string[],
  userId?: number,
) {
  return await prisma.book.create({
    data: {
      author: inputAuthor,
      title: inputTitle,
      userId: userId ?? null,
      bookGenres: {
        create: genres.map((genreName) => ({
          genre: {
            connectOrCreate: {
              where: { name: genreName },
              create: { name: genreName },
            },
          },
        })),
      },
    },
  });
}
/**
 * Updates a book. If a column is not provided the existing value is kept. A column can be set to null.
 *
 * @returns true if the book was updated, false otherwise
 */
//
async function updateBook(
  bookId: number,
  data: Partial<Omit<Book, "id" | "createdAt" | "updatedAt">>,
) {
  try {
    await prisma.book.update({
      where: { id: bookId },
      data: data,
    });
  } catch {
    return false;
  }

  return true;
}

/**
 * Returns all books, paginated based on a page number (1-based) and page size parameters.
 *
 * @returns all books for the given page and the total count of all books
 */
async function allBooks(books: Book[], booksPerPage: number) {}

// ========================================================================================================================

// Genres

/**
 * Creates a genre by name. Throws an error if it already exists
 */
async function createGenre(inputName: string) {
  if (await findGenreByName(inputName)) {
    throw new Error(`Genre "${inputName}" already exists`);
  }

  await prisma.genre.create({
    data: { name: inputName },
  });
}

/**
 * Finds a genre by its name. Return null if none is found
 */
async function findGenreByName(inputName: string) {
  //const existing = await prisma.genre.findUnique({
  return await prisma.genre.findUnique({
    where: {
      name: inputName,
    },
  });

  //actually findUnique returns null if not found
  //but I will do it my way :)
  //return existing != null ? existing : null;
}

// Comments

/**
 * Create a new comment by some user for some book
 */
async function createComment(inputText: string, user: User, book: Book) {
  await prisma.comment.create({
    data: { text: inputText, userId: user.id, bookId: book.id },
  });
}

/**
 * Updates a comment. Only the text should be updatable
 */
async function updateComment(id: number, data: Pick<Comment, "id">) {
  try {
    await prisma.comment.update({
      where: { id: id },
      data: data,
    });
  } catch {
    return false;
  }
  return true;
}

/**
 * Deletes a comment
 */
async function deleteComment(id: number) {
  await prisma.comment.delete({
    where: { id: id },
  });
}

/**
 * Removes all comments for a book
 */
async function removeAllCommentsForBook(bookId: number) {
  await prisma.comment.deleteMany({
    where: {
      bookId: bookId,
    },
  });
}

// ========================================================================================================================
