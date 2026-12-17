import { useState, type JSX } from "react";
import BookCard from "./BookCard";
import type { Book } from "./types";

export default function Library() {
  const [books, setBooks] = useState<Book[]>([
    { id: 1, title: "Foo", author: "John Doe", available: true },
    { id: 2, title: "Bar", author: "Jane Doe", available: false },
    { id: 3, title: "Baz", author: "John Doe", available: true },
    { id: 4, title: "Qux", author: "Jane Doe", available: false },
  ]);

  const [isFiltering, setIsFiltering] = useState(false);

  const availableBooks = books.filter((book) => book.available).length;

  function handleOnBorrow(id: number) {
    const newBooks: Book[] = [];
    for (const book of books) {
      if (book.id === id) {
        newBooks.push({ ...book, available: !book.available });
      } else {
        newBooks.push(book);
      }
    }
    setBooks(newBooks);
  }

  function renderBooks(filterNonAvailable: boolean) {
    const bookElements: JSX.Element[] = [];
    for (const book of books) {
      if (filterNonAvailable && !book.available) {
        continue;
      }

      bookElements.push(
        <BookCard key={book.id} book={book} onBorrow={handleOnBorrow} />,
      );
    }

    if (bookElements.length === 0) {
      return <p>No books match</p>;
    }

    return bookElements;
  }

  function handleFilterChange(e: React.ChangeEvent<HTMLInputElement>) {
    setIsFiltering(e.target.checked);
  }

  return (
    <>
      <p>Available book count: {availableBooks}</p>
      <label htmlFor="filter">Only available books:</label>
      <input
        type="checkbox"
        checked={isFiltering}
        onChange={handleFilterChange}
        id="filter"
      />
      {renderBooks(isFiltering)}
    </>
  );
}
