import { useState } from "react";
import { type Book } from "../BooksList/BooksList";
import styles from "./BookCard.module.css";
import { clsx } from "clsx";
import { Button } from "../Button/button";
import { Link, useNavigate } from "react-router";

interface BookCardProps {
  book: Book;
  editEnabled: boolean;
}

type еxpandedOptions = "details" | "comments" | "edit";
const MAX_COMMENTS_ON_CARD = 1;

export function BookCard({ book, editEnabled }: BookCardProps) {
  const navigate = useNavigate();
  const [openSection, setOpenSection] = useState<еxpandedOptions | null>(null);

  const toggle = (section: еxpandedOptions) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className={styles.card}>
      <h2>{book.title}</h2>
      <img className={styles.imageView} src={book.image}></img>
      <div className={styles.cardActions}>
        <button
          onClick={() => toggle("details")}
          className={clsx(
            styles.cardButton,
            openSection === "details" ? styles.cardButtonActive : "",
          )}
        >
          <i className="fas fa-circle-info"></i>
          Details
        </button>
        <button
          onClick={() => toggle("comments")}
          className={clsx(
            styles.cardButton,
            openSection === "comments" ? styles.cardButtonActive : "",
          )}
          color={"primary"}
        >
          <i className="fas fa-comments"></i>
          Comments
        </button>
        {editEnabled && (
          <button
            onClick={() => navigate(`/books/${book.id}?tab=details`)}
            className={clsx(
              styles.cardButton,
              openSection === "edit" ? styles.cardButtonActive : "",
            )}
            color={"primary"}
          >
            <i className="fas fa-edit"></i>
            Edit
          </button>
        )}
      </div>

      <div
        className={clsx(
          styles.cardExpand,
          openSection ? styles.cardExpandOpen : "",
        )}
      >
        {openSection === "details" && (
          <div className={styles.cardDetails}>
            <div className={styles.cardDetailsRows}>
              <span className={styles.cardDetailsLabel}>
                <i className="fas fa-user-pen"></i> Author
              </span>
              <span className={styles.cardDetailsValue}>{book.author}</span>
            </div>
            <div className={styles.cardDetailsRows}>
              <span className={styles.cardDetailsLabel}>
                <i className="fas fa-tag"></i> Genres
              </span>
              <span className={styles.cardDetailsValue}>
                {book.genres.length != 0 ? book.genres.join(", ") : "No Genre"}
              </span>
            </div>
            <div className={styles.cardDetailsRows}>
              <span className={styles.cardDetailsLabel}>
                <i className="fas fa-house-user"></i> Owner
              </span>
              <span className={styles.cardDetailsValue}>{book.owner}</span>
            </div>
          </div>
        )}

        {openSection === "comments" && (
          <div className={styles.commentsSection}>
            <p>Comments</p>
            <ul>
              {book.comments.slice(0, MAX_COMMENTS_ON_CARD).map((comment) => (
                <li>
                  <span className={styles.avatar}>{comment.user[0]}</span>
                  <strong>{comment.user}:</strong> {comment.text}
                </li>
              ))}
            </ul>
            <Link
              to={`/books/${book.id}?tab=comments`}
              style={{ textDecoration: "none" }}
            >
              {book.comments.length > MAX_COMMENTS_ON_CARD ? (
                <Button style={{ minWidth: "10rem", marginTop: "0.5rem" }}>
                  See more
                </Button>
              ) : (
                <Button style={{ minWidth: "10rem", marginTop: "0.5rem" }}>
                  Add comment
                </Button>
              )}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
