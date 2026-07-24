function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
       IELTS BY TUNG
      </div>

      <ul className="menu">
        <li>🏠 Home</li>
        <li>📚 Grammar</li>
        <li>🎧 Listening</li>
        <li>📖 Reading</li>
        <li>✍ Writing</li>
        <li>🎤 Speaking</li>
      </ul>

      <button className="login-btn">
        Bắt đầu
      </button>
    </nav>
  );
}

export default Navbar;