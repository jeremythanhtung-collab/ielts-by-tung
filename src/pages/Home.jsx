import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const handleContinue = () => {
    localStorage.setItem("fullName", fullName);
    localStorage.setItem("studentClass", studentClass);

    navigate("/dashboard");
  };

  return (
    <section className="hero">
      <h1>Learn English With Confidence</h1>

      <p>Welcome to IELTS BY TUNG</p>

      <div className="student-form">
        <input
          type="text"
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter your class (e.g. K57.2)"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        />

        <button onClick={handleContinue}>
          🚀 CONTINUE
        </button>
      </div>
    </section>
  );
}

export default Home;