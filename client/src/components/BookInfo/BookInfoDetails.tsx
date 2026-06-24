import { useNavigate } from "react-router";
import type { Book } from "../BooksList/BooksList";
import styles from "./BookInfo.module.css";
import formStyles from "./../MyAccount/MyAccount.module.css";
import genreStyles from "./../MyBooks/MyBooks.module.css";
import { deleteBook, updateBook } from "../../services/BooksService";
import { Button } from "../Button/button";
import { authService } from "../../services/AuthService";
import { useState } from "react";
import type { Genre } from "../MyBooks/MyBooks";
import { useAsync } from "../../hooks/useAsync";
import { loadGenres } from "../../services/GenresService";
import clsx from "clsx";

export interface BookInfoProps {
  book: Book;
}

export function BookInfoDetails({ book }: BookInfoProps) {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [formData, setFormData] = useState({
    id: book.id,
    title: book.title,
    author: book.author,
    genres: book.genres,
    image: book.image,
  });

  const user = authService.getCurrentUser();
  const isBookMine = user.name === book.owner;

  const handleSave = async () => {
    try {
      await updateBook(formData, book.id);
      navigate(0);
    } catch (error) {
      console.error("Failed to update profile", error);
    }
  };

  useAsync(loadGenres, (genres) => setGenres(genres), []);

  return (
    <div className={styles.details}>
      {isEditing && (
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>
            <i className="fa-solid fa-book-open-reader"></i>Title
          </span>
          <input
            type="text"
            className={formStyles.editInput}
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="Write new book title.."
          ></input>
        </div>
      )}
      <div className={styles.detailRow}>
        <span className={styles.detailLabel}>
          <i className="fa-solid fa-user"></i>Author
        </span>
        {isEditing ? (
          <input
            type="url"
            className={formStyles.editInput}
            value={formData.author}
            onChange={(e) =>
              setFormData({ ...formData, author: e.target.value })
            }
            placeholder="Write new author name.."
          ></input>
        ) : (
          <span className={styles.detailValue}>{formData.author}</span>
        )}
      </div>
      {isEditing && (
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>
            <i className="fa-regular fa-file-image"></i>Image
          </span>
          <input
            type="text"
            className={formStyles.editInput}
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
            placeholder="Write new image url.."
          ></input>
        </div>
      )}
      <div className={styles.detailRow}>
        <span className={styles.detailLabel}>
          <i className="fas fa-tag"></i> Genres
        </span>
        {isEditing ? (
          <div className={genreStyles.genresPicker}>
            {genres.map((g) => (
              <label
                key={g.id}
                className={clsx(
                  genreStyles.genreBadge,
                  formData.genres.includes(g.name)
                    ? genreStyles.genreBadgeActive
                    : "",
                )}
              >
                <input
                  type="checkbox"
                  checked={formData.genres.includes(g.name)}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      genres: formData.genres.includes(g.name)
                        ? formData.genres.filter((genre) => genre !== g.name)
                        : [...formData.genres, g.name],
                    })
                  }
                />
                {g.name}
              </label>
            ))}
          </div>
        ) : (
          <span className={styles.detailValue}>
            {book.genres.length !== 0 ? book.genres.join(", ") : "No Genre"}
          </span>
        )}
      </div>
      {!isEditing && (
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>
            <i className="fas fa-house-user"></i> Owner
          </span>
          <span className={styles.detailValue}>{book.owner}</span>
        </div>
      )}
      <>
        {isBookMine && (
          <>
            {isEditing && (
              <>
                <Button onClick={() => handleSave()}>
                  <i className={clsx("fas fa-save")} />
                  Save
                </Button>
                <Button onClick={() => setIsEditing(false)}>
                  <i className={clsx("fas fa-arrow-rotate-left")} />
                  Cancel
                </Button>
              </>
            )}
            {!isEditing && (
              <>
                <Button
                  onClick={async (e) => {
                    e.preventDefault();
                    setIsEditing(true);
                  }}
                >
                  <i className="fas fa-edit" /> Edit Book
                </Button>

                <Button
                  onClick={async (e) => {
                    e.preventDefault();
                    const confirmed = window.confirm(
                      "Are you sure you want to delete this book?",
                    );
                    if (!confirmed) return;
                    try {
                      await deleteBook(Number(book.id));
                      navigate("/myBooks");
                    } catch {}
                  }}
                >
                  <i className="fa-solid fa-trash-can"></i>Delete Book
                </Button>
              </>
            )}
          </>
        )}
      </>
    </div>
  );
}
