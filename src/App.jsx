import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Grammar from "./pages/Grammar";
import Listening from "./pages/Listening";
import Reading from "./pages/Reading";
import Writing from "./pages/Writing";
import Speaking from "./pages/Speaking";

import Teacher from "./pages/Teacher";
import ManageBook from "./pages/ManageBook";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/teacher" element={<Teacher />} />

        <Route path="/teacher/book/:id" element={<ManageBook />} />

        <Route path="/grammar" element={<Grammar />} />

        <Route path="/listening" element={<Listening />} />

        <Route path="/reading" element={<Reading />} />

        <Route path="/writing" element={<Writing />} />

        <Route path="/speaking" element={<Speaking />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;