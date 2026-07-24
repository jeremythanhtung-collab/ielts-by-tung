import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Teacher.css";

import {
  getBooks,
  addBook,
  deleteBook,
} from "../services/bookService";

function Teacher() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [skill, setSkill] = useState("Listening");

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    const data = await getBooks();
    setBooks(data);
  }

  async function handleAddBook() {
    if (title.trim() === "") {
      alert("Please enter a book title.");
      return;
    }

    await addBook(title, skill);

    setTitle("");
    setSkill("Listening");

    loadBooks();
  }

  async function handleDeleteBook(id) {
    const ok = window.confirm("Delete this book?");
    if (!ok) return;

    await deleteBook(id);

    loadBooks();
  }

  return (
    <>
      <Navbar />

      <div className="teacher">

        <h1>Teacher Dashboard</h1>

        <div className="teacher-card">

          <h2>Add New Book</h2>

          <input
            type="text"
            placeholder="Cambridge 21"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          >
            <option>Listening</option>
            <option>Reading</option>
            <option>Writing</option>
            <option>Speaking</option>
          </select>

          <button onClick={handleAddBook}>
            Add Book
          </button>

        </div>

        <div
          className="teacher-card"
          style={{ marginTop: "30px" }}
        >

          <h2>Books</h2>

          {books.length === 0 ? (

            <p>No books found.</p>

          ) : (

            books.map((book) => (

              <div
                key={book.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "15px 0",
                  borderBottom: "1px solid #eee",
                }}
              >

                <div>

                  <h3 style={{ margin: 0 }}>
                    {book.title}
                  </h3>

                  <small>{book.skill}</small>

                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >

                  <Link
                    to={`/teacher/book/${book.id}`}
                  >
                    <button
                      style={{
                        width: "100px",
                        background: "#198754",
                      }}
                    >
                      Manage
                    </button>
                  </Link>

                  <button
                    style={{
                      width: "90px",
                      background: "#dc3545",
                    }}
                    onClick={() =>
                      handleDeleteBook(book.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </>
  );
}

export default Teacher;