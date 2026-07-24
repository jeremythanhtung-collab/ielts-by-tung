import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

import { getBooks } from "../services/bookService";

function Listening() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    const data = await getBooks();

    const listeningBooks = data.filter(
      (book) => book.skill === "Listening"
    );

    setBooks(listeningBooks);
  }

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Listening</h1>

        <p>Select a Cambridge Book</p>

        <div className="card-container">
          {books.map((book) => (
            <Link
              key={book.id}
              to={`/listening/${book.id}`}
              className="card"
            >
              <div style={{ fontSize: "55px" }}>🎧</div>

              <h3>{book.title}</h3>

              <p>Listening Practice</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Listening;