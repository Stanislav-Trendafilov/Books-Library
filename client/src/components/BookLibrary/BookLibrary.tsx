import { useState } from "react";
import { type Book, BooksList } from "../BooksList/BooksList";
import styles from "./BookLibrary.module.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { filterBooks, loadBooks } from "../../services/BooksService";
import { Button } from "../Button/button";
import { useSearchParams } from "react-router";
import { useAsync } from "../../hooks/useAsync";
import clsx from "clsx";
import { Loading } from "../StatusPage/loading";
//The idea of { } is to change the HTML syntax back to JS syntax

export function BookLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const searchTerm = searchParams.get("search_book") || "";

  const [isGrid, setIsGrid] = useState(() => {
    return localStorage.getItem("grid") === "true";
  });

  useAsync(
    loadBooks,
    (books) => {
      setBooks(books);
    },
    [],
    setIsLoading,
  );

  if (isLoading) {
    return <Loading loadingText="Loading books..."/>;
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    setSearchParams(value ? { search_book: value } : {});
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.main}>
        <div className={styles.mainContent}>
          <h1 className={styles.headTitle}>Hello from Book Library!</h1>
          <p className={styles.headSubtitle}>
            Find your next favourite history in our catalogue
          </p>
          <div className={styles.searchRow}>
            <div className={styles.searchBar}>
              <i
                className={clsx(
                  "fas fa-solid fa-magnifying-glass",
                  styles.searchBarIcon,
                )}
              ></i>
              <input
                placeholder="Search book by given title, author or genre..."
                onChange={handleSearch}
                className={styles.searchBarInput}
                value={searchTerm}
              />
            </div>
            <Button
              onClick={() => {
                localStorage.setItem("grid", String(!isGrid));
                setIsGrid(!isGrid);
              }}
              className={styles.toggleViewBtn}
              color={"primary"}
              value={searchTerm}
            >
              <i
                className={
                  isGrid ? "fa-solid fa-toggle-off" : "fa-solid fa-toggle-on"
                }
              ></i>
              {isGrid ? "Switch to list" : "Switch to grid"}
            </Button>
          </div>
          <BooksList
            books={filterBooks(searchTerm, books)}
            isGrid={isGrid}
            editBookPage={false}
          />
        </div>
        <footer className={styles.footer}>
          © {new Date().getFullYear()} My Book Library. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
