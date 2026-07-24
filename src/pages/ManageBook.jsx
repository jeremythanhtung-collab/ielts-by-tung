import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Teacher.css";

import {
  getTests,
  addTest,
} from "../services/testService";

function ManageBook() {
  const { id } = useParams();

  const [tests, setTests] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    loadTests();
  }, []);

  async function loadTests() {
    const data = await getTests(id);
    setTests(data);
  }

  async function handleAddTest() {
    if (name.trim() === "") {
      alert("Enter test name");
      return;
    }

    await addTest(id, name);

    setName("");

    loadTests();
  }

  return (
    <>
      <Navbar />

      <div className="teacher">

        <h1>Manage Tests</h1>

        <div className="teacher-card">

          <input
            placeholder="Test 1"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <button onClick={handleAddTest}>
            Add Test
          </button>

        </div>

        <div
          className="teacher-card"
          style={{marginTop:"30px"}}
        >

          <h2>Tests</h2>

          {tests.map((test)=>(
            <div
              key={test.id}
              style={{
                padding:"15px 0",
                borderBottom:"1px solid #eee"
              }}
            >
              {test.name}
            </div>
          ))}

        </div>

      </div>

    </>
  );
}

export default ManageBook;