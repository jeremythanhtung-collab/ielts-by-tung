import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import Navbar from "../components/Navbar";
import "../styles/Listening.css";
import { getPublishedTestsBySkill } from "../services/testService";

function Listening() {
  const [groupedTests, setGroupedTests] = useState({});
  const [selectedBook, setSelectedBook] = useState("");
  const [selectedTest, setSelectedTest] = useState(null);

  useEffect(() => {
    async function loadTests() {
      const data = await getPublishedTestsBySkill("Listening");
      const grouped = data.reduce((accumulator, item) => {
        const key = item.book || "Unknown";
        if (!accumulator[key]) {
          accumulator[key] = [];
        }
        accumulator[key].push(item);
        return accumulator;
      }, {});

      const books = Object.keys(grouped);
      setGroupedTests(grouped);
      if (books.length) {
        setSelectedBook(books[0]);
        setSelectedTest(grouped[books[0]][0]);
      }
    }

    loadTests();
  }, []);

  function handleSelectBook(book) {
    setSelectedBook(book);
    setSelectedTest(groupedTests[book][0]);
  }

  const books = Object.entries(groupedTests);
  const activeTests = selectedBook ? groupedTests[selectedBook] || [] : [];

  return (
    <>
      <Navbar />

      <div className="listening-page">
        <div className="listening-hero">
          <h1>Listening Practice</h1>
          <p>Select a Cambridge book to explore published listening tests.</p>
        </div>

        <div className="listening-grid">
          <div className="book-section">
            <h2>Cambridge Books</h2>
            <div className="book-list">
              {books.length === 0 ? (
                <p className="empty-state">No listening tests published yet.</p>
              ) : (
                books.map(([book, tests]) => (
                  <button
                    key={book}
                    className={`book-card ${selectedBook === book ? "active" : ""}`}
                    onClick={() => handleSelectBook(book)}
                  >
                    <span className="book-title">Cambridge {book}</span>
                    <span className="book-count">{tests.length} test{tests.length > 1 ? "s" : ""}</span>
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="test-section">
            <h2>Tests</h2>
            {activeTests.length === 0 ? (
              <p className="empty-state">Select a book to view available tests.</p>
            ) : (
              <>
                <div className="test-list">
                  {activeTests.map((test) => (
                    <div key={test.id} className="test-card">
                      <div>
                        <h3>{test.title || test.test}</h3>
                        <p>{test.test}</p>
                      </div>
                      <button onClick={() => setSelectedTest(test)}>Start Exam</button>
                    </div>
                  ))}
                </div>

                {selectedTest ? (
                  <div className="exam-card">
                    <h3>{selectedTest.title || selectedTest.test}</h3>
                    <p>{selectedTest.skill} • Cambridge {selectedTest.book}</p>
                    <div className="exam-actions">
                      <a href={selectedTest.pdfUrl} target="_blank" rel="noreferrer">
                        Open PDF
                      </a>
                      {selectedTest.audioUrl ? (
                        <ReactPlayer url={selectedTest.audioUrl} controls width="100%" height="50px" />
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Listening;