import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

function Dashboard() {
  const fullName = localStorage.getItem("fullName") || "Student";
  const studentClass = localStorage.getItem("studentClass") || "";

  const handleChangeStudent = () => {
    localStorage.removeItem("fullName");
    localStorage.removeItem("studentClass");
    window.location.href = "/";
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>IELTS BY TUNG</h1>

        <p className="welcome">
          Welcome back, <strong>{fullName}</strong> 👋
        </p>

        <div className="student-info">
          <p>
            <strong>Class:</strong> {studentClass}
          </p>
        </div>

        <h2>Choose a Skill</h2>

        <div className="card-container">
          <Link to="/grammar" className="card">
            <div style={{ fontSize: "50px" }}>📚</div>
            <h3>Grammar</h3>
            <p>Build your grammar foundation</p>
          </Link>

          <Link to="/listening" className="card">
            <div style={{ fontSize: "50px" }}>🎧</div>
            <h3>Listening</h3>
            <p>Practice with real IELTS audio</p>
          </Link>

          <Link to="/reading" className="card">
            <div style={{ fontSize: "50px" }}>📖</div>
            <h3>Reading</h3>
            <p>Improve reading speed & accuracy</p>
          </Link>

          <Link to="/writing" className="card">
            <div style={{ fontSize: "50px" }}>✍️</div>
            <h3>Writing</h3>
            <p>Learn Task 1 & Task 2</p>
          </Link>

          <Link to="/speaking" className="card">
            <div style={{ fontSize: "50px" }}>🎤</div>
            <h3>Speaking</h3>
            <p>Practice speaking naturally</p>
          </Link>
        </div>

        <div className="progress-box">
          <h3>Recent Activity</h3>
          <p>No lessons completed yet.</p>
        </div>

        <button className="change-btn" onClick={handleChangeStudent}>
          Change Student
        </button>
      </div>
    </>
  );
}

export default Dashboard;