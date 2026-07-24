import Navbar from "../components/Navbar";

function Courses() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Courses</h1>

        <p>Select a course to begin learning.</p>

        <div
          style={{
            maxWidth: "900px",
            margin: "40px auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              border: "2px solid #fbc02d",
            }}
          >
            <h2>📚 Grammar</h2>
            <p>Coming Soon</p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              border: "2px solid #fbc02d",
            }}
          >
            <h2>🎧 Listening</h2>
            <p>Coming Soon</p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              border: "2px solid #fbc02d",
            }}
          >
            <h2>📖 Reading</h2>
            <p>Coming Soon</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Courses;