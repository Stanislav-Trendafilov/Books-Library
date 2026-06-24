import { useMemo, useState } from "react";
import { authService } from "../../services/AuthService";
import styles from "./MyAccount.module.css";
import type { Book } from "../BooksList/BooksList";
import { useAsync } from "../../hooks/useAsync";
import { loadBooks } from "../../services/BooksService";

export function AccontStats() {
  const user = authService.getCurrentUser();
  const [books, setBooks] = useState<Book[]>([]);

  useAsync(
    loadBooks,
    (books) => {
      setBooks(books);
    },
    [],
  );

  const totalBooks = useMemo(
    () => books.filter((b) => b.owner === user.name),
    [books, user.name],
  ).length;

  const totalComments = useMemo(
    () => books.flatMap((b) => b.comments).filter((c) => c.user === user.name),
    [books, user.name],
  ).length;

  return (
    <div className={styles.statsGrid}>
      <div className={styles.statCard}>
        <div className={styles.statIcon}>
          <i className="fas fa-book-open" />
        </div>
        <div className={styles.statInfo}>
          <span className={styles.statNumber}>{totalBooks}</span>
          <span className={styles.statLabel}>Books Added</span>
        </div>
      </div>

      <div className={styles.statCard}>
        <div className={styles.statIcon}>
          <i className="fas fa-comments" />
        </div>
        <div className={styles.statInfo}>
          <span className={styles.statNumber}>{totalComments}</span>
          <span className={styles.statLabel}>Comments Left</span>
        </div>
      </div>
    </div>
  );
}
