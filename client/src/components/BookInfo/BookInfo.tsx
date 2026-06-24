import { useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router";
import type { Book } from "../BooksList/BooksList";
import styles from "./BookInfo.module.css";
import { useAsync } from "../../hooks/useAsync";
import { loadBookById } from "../../services/BooksService";
import { Button } from "../Button/button";
import clsx from "clsx";
import { BookInfoDetails } from "./BookInfoDetails";
import { BookInfoComments } from "./BookInfoComments";
import { Loading } from "../StatusPage/loading";
import { PageNotFound } from "../StatusPage/pageNotFound";

export function BookInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [book, setBook] = useState<Book>();
  const activeTab =
    (searchParams.get("tab") as "details" | "comments") ?? "details";
  const [error, setError] = useState<string>("");
  //Add loading when page is waiting to fetch book with more content
  const [isLoading, setIsLoading] = useState(true);

  useAsync(
    () => loadBookById(Number(id)),
    (book) => setBook(book),
    [id],
    setIsLoading,
    () => setError("Book not found"),
  );

  if (isLoading) {
    return <Loading loadingText="Loading book details..."/>;
  }

  if (error || !book) {
    return <PageNotFound error={error} />;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.header}>
            <Button
              className={styles.navigateButton}
              onClick={() => navigate(-1)}
            >
              <i className="fas fa-arrow-left"></i>Back
            </Button>
            <h1 className={styles.title}>{book.title}</h1>
          </div>

          <div className={styles.body}>
            <div className={styles.coverWrapper}>
              <img className={styles.cover} src={book.image} />
            </div>
            <div className={styles.content}>
              <div className={styles.tabs}>
                <button
                  className={clsx(
                    styles.tab,
                    activeTab === "details" ? styles.tabActive : "",
                  )}
                  onClick={() => navigate(`/books/${id}?tab=details`)}
                >
                  <i className="fas fa-circle-info"></i> Details
                </button>
                <button
                  className={clsx(
                    styles.tab,
                    activeTab === "comments" ? styles.tabActive : "",
                  )}
                  onClick={() => navigate(`/books/${id}?tab=comments`)}
                >
                  <i className="fas fa-comments"></i> Comments
                  {book.comments.length > 0 && (
                    <span className={styles.badge}>{book.comments.length}</span>
                  )}
                </button>
              </div>

              {activeTab === "details" && <BookInfoDetails book={book} />}

              {activeTab === "comments" && <BookInfoComments book={book} />}
            </div>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} My Book Library. All rights reserved.
      </footer>
    </div>
  );
}
