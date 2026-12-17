import type { Book } from "./types";

type BookCardProps = { book: Book; onBorrow: (id: number) => void };

export default function BookCard(props: BookCardProps) {
  function handleOnClick() {
    props.onBorrow(props.book.id);
  }

  return (
    <div>
      <ul>
        <li>Title: {props.book.title}</li>
        <li>Author: {props.book.author}</li>
        <li>{props.book.available ? "Available" : "Borrowed"}</li>
        {props.book.available && (
          <button onClick={handleOnClick}>Borrow</button>
        )}
      </ul>
    </div>
  );
}
