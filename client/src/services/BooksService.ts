import type { Book } from "../components/BooksList/BooksList";
import { api } from "./Api";

export interface AddBook {
  title: string;
  author: string;
  userId: string;
  genres: string[];
  image: string;
}

export interface UpdateBook {
  title?: string;
  author?: string;
  genres?: string[];
  image?: string;
}

export async function loadBooks() {
  const books = await api.get<Book[]>("/books");
  return books;
}

export async function loadBookById(id: Number) {
  const book = await api.get<Book>(`/books/${id}`);
  return book;
}

export async function addBook(data: AddBook) {
  await api.post<Book>("/books", { body: data });
}

export async function deleteBook(id: number) {
  await api.delete<Book>(`/books/${id}`);
}

export async function updateBook(data: UpdateBook, id: number) {
  await api.put(`/books/${id}`, { body: data });
}

export function filterBooks(searchTerm: string, books: Book[]) {
  return books.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.genres.some((genre) =>
        genre.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );
}
