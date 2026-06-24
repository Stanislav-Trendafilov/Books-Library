import { useState } from "react";
import { useAsync } from "../../hooks/useAsync";
import { addBook } from "../../services/BooksService";
import { authService } from "../../services/AuthService";
import styles from "../MyBooks/MyBooks.module.css";
import { Button } from "../Button/button";
import { useNavigate } from "react-router";
import { loadGenres } from "../../services/GenresService";
import clsx from "clsx";
import type { Genre } from "./MyBooks";

export function AddBookForm() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const [genres, setGenres] = useState<Genre[]>([]);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genres: [] as string[],
    imageUrl: "",
  });

  useAsync(
    loadGenres,
    (genres) => {
      setGenres(genres);
    },
    [],
  );

  return (
    <section className={styles.formContainer}>
      <h2 className={styles.sectionTitle}>
        <i className="fas fa-plus-circle" /> ADD NEW BOOK
      </h2>
      <form
        className={styles.addForm}
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await addBook({
              userId: user.id,
              title: newBook.title,
              author: newBook.author,
              genres: newBook.genres,
              image: newBook.imageUrl,
            });
            //Navigate to same page to refresh and show the added book
            navigate(0);
          } catch (err) {
            console.error(err);
          }
        }}
      >
        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Book Title..."
            value={newBook.title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Author..."
            value={newBook.author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            required
          />
        </div>
        <div className={styles.inputGroup}>
          <input
            type="url"
            placeholder="Add image url..."
            value={newBook.imageUrl}
            onChange={(e) =>
              setNewBook({ ...newBook, imageUrl: e.target.value })
            }
            required
          />
        </div>
        <div className={styles.inputGroup}>
          <div className={styles.genresPicker}>
            {genres.map((g) => (
              <label
                key={g.id}
                className={clsx(
                  styles.genreBadge,
                  newBook.genres.includes(g.name)
                    ? styles.genreBadgeActive
                    : "",
                )}
              >
                <input
                  type="checkbox"
                  checked={newBook.genres.includes(g.name)}
                  onChange={() =>
                    setNewBook({
                      ...newBook,
                      genres: newBook.genres.includes(g.name)
                        ? newBook.genres.filter((genre) => genre !== g.name)
                        : [...newBook.genres, g.name],
                    })
                  }
                />
                {g.name}
              </label>
            ))}
            <p style={{ display: "flex", alignItems: "center", margin: 0 }}>
              (choose genres)
            </p>
          </div>
        </div>
        <Button className={styles.submitButton}>
          <i className="fas fa-save" /> Add book
        </Button>
      </form>
    </section>
  );
}
