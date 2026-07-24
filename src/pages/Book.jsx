import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

function Book() {
  const { book } = useParams();

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Cambridge {book}</h1>

        <p>Select a test</p>

        <div className="card-container">
          {[1, 2, 3, 4].map((test) => (
            <Link
              key={test}
              to={`/listening/cambridge-${book}/test-${test}`}
              className="card"
            >
              <div style={{ fontSize: "50px" }}>📄</div>

              <h3>Test {test}</h3>

              <p>Listening Practice</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Book;