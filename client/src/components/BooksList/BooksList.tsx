import { BookCard } from "../BookCard/BookCard";
import listStyle from "./ListCard/BooksList.module.css";
import gridStyle from "./GridCard/BooksGrid.module.css";

export interface Comment {
  user: string;
  text: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  owner: string;
  genres: string[];
  image: string;
  comments: Comment[];
}

interface BooksListProps {
  books: Book[];
  isGrid: boolean;
  editBookPage: boolean;
}

export function BooksList({ books, isGrid, editBookPage }: BooksListProps) {
  if (books.length === 0) {
    return editBookPage ? (
      <div>
        <img src="https://media.tenor.com/i8W2165dGc4AAAAM/library-reading.gif"></img>
        <p className={listStyle.invalidSearch}>
          Add your first book!
        </p>
      </div>
    ) : (
      <div>
        <img src="https://assets-v2.lottiefiles.com/a/a464b720-5614-11ef-8779-c752757af61c/CK1suC217k.gif"></img>
        <p className={listStyle.invalidSearch}>
          "There are no books with these key words"
        </p>
      </div>
    );
  }
  return (
    <ul className={isGrid ? gridStyle.booksGrid : listStyle.booksList}>
      {books.map((book) => (
        <BookCard book={book} editEnabled={editBookPage} />
      ))}
    </ul>
  );
}
