import { useMemo, useState } from "react";
import { useAsync } from "../../hooks/useAsync";
import { loadBooks } from "../../services/BooksService";
import { BooksList, type Book } from "../BooksList/BooksList";
import { authService } from "../../services/AuthService";
import styles from "../MyBooks/MyBooks.module.css";
import { AddBookForm } from "./AddBookForm";
import { Loading } from "../StatusPage/loading";

export interface Genre {
  id: number;
  name: string;
}

export function MyBooks() {
  const user = authService.getCurrentUser();
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useAsync(
    loadBooks,
    (books) => {
      setBooks(books);
    },
    [],
    setIsLoading,
  );

  const myBooks = useMemo(
    () => books.filter((b) => b.owner === user.name),
    [books, user.name],
  );

  if (isLoading) {
    return <Loading loadingText="Loading your books..." />;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.page}>
        <header className={styles.headerSection}>
          <h1 className={styles.title}>Your personal library</h1>
          <p className={styles.subtitle}>
            Hello, <strong>{user.name}</strong>! Here you can find all your
            books.
          </p>
        </header>
        <AddBookForm />
        <BooksList books={myBooks} isGrid={true} editBookPage={true} />
      </div>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} My Book Library. All rights reserved.
      </footer>
    </div>
  );
}
