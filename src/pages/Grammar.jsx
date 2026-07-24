import "../styles/Course.css";

function Grammar() {
  return (
    <div className="course-page">
      <h1>📚 Grammar Course</h1>

      <p>Choose a lesson below.</p>

      <div className="lesson-list">

        <div className="lesson-card">
          <h3>Tenses</h3>
          <p>12 lessons</p>
        </div>

        <div className="lesson-card">
          <h3>Passive Voice</h3>
          <p>6 lessons</p>
        </div>

        <div className="lesson-card">
          <h3>Relative Clauses</h3>
          <p>8 lessons</p>
        </div>

        <div className="lesson-card">
          <h3>Conditionals</h3>
          <p>10 lessons</p>
        </div>

        <div className="lesson-card">
          <h3>Reported Speech</h3>
          <p>7 lessons</p>
        </div>

        <div className="lesson-card">
          <h3>Articles</h3>
          <p>5 lessons</p>
        </div>

      </div>
    </div>
  );
}

export default Grammar;