import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/Teacher.css";
import { publishTest } from "../services/testService";
import { uploadAsset } from "../services/storageService";

function Teacher() {
  const [skill, setSkill] = useState("Listening");
  const [book, setBook] = useState("18");
  const [test, setTest] = useState("Test 1");
  const [title, setTitle] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [audioFile, setAudioFile] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState("");
  const pdfInputRef = useRef(null);
  const audioInputRef = useRef(null);

  async function handlePublish() {
    if (!title.trim()) {
      setFeedback("Please enter a title for the test.");
      return;
    }

    if (!pdfFile) {
      setFeedback("Please upload a PDF file.");
      return;
    }

    if (!audioFile) {
      setFeedback("Please upload an MP3 file.");
      return;
    }

    setIsPublishing(true);
    setFeedback("");
    setUploadProgress(0);
    setUploadStage("Uploading PDF");

    try {
      const normalizedBook = book.replace(/\s+/g, "-").toLowerCase();
      const normalizedTest = test.toLowerCase().replace(/\s+/g, "-");
      const pdfPath = `listening/cambridge-${normalizedBook}/test-${normalizedTest}/question.pdf`;
      const audioPath = `listening/cambridge-${normalizedBook}/test-${normalizedTest}/audio.mp3`;

      const pdfUrl = await uploadAsset(pdfFile, pdfPath, (progress) => {
        setUploadProgress(progress);
      });

      setUploadStage("Uploading MP3");
      setUploadProgress(0);
      const audioUrl = await uploadAsset(audioFile, audioPath, (progress) => {
        setUploadProgress(progress);
      });

      setUploadStage("Saving test");
      setUploadProgress(100);
      await publishTest({
        title: title.trim(),
        skill,
        book,
        test,
        pdfUrl,
        audioUrl,
      });

      setFeedback("Test published successfully.");
      setTitle("");
      setSkill("Listening");
      setBook("18");
      setTest("Test 1");
      setPdfFile(null);
      setAudioFile(null);
      setUploadProgress(0);
      setUploadStage("");
      if (pdfInputRef.current) {
        pdfInputRef.current.value = "";
      }
      if (audioInputRef.current) {
        audioInputRef.current.value = "";
      }
    } catch (error) {
      console.error(error);
      setFeedback("Publishing failed. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <>
      <Navbar />

      <div className="teacher">
        <h1>Teacher Dashboard</h1>

        <div className="teacher-card">
          <h2>Publish IELTS Test</h2>

          <label className="field-label" htmlFor="title">
            Test title
          </label>
          <input
            id="title"
            type="text"
            placeholder="Cambridge 18 Listening Test 1"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <label className="field-label" htmlFor="skill">
            Skill
          </label>
          <select id="skill" value={skill} onChange={(event) => setSkill(event.target.value)}>
            <option value="Listening">Listening</option>
            <option value="Reading">Reading</option>
            <option value="Writing">Writing</option>
            <option value="Speaking">Speaking</option>
          </select>

          <label className="field-label" htmlFor="book">
            Cambridge Book
          </label>
          <select id="book" value={book} onChange={(event) => setBook(event.target.value)}>
            <option value="15">15</option>
            <option value="16">16</option>
            <option value="17">17</option>
            <option value="18">18</option>
            <option value="19">19</option>
            <option value="20">20</option>
          </select>

          <label className="field-label" htmlFor="test">
            Test
          </label>
          <select id="test" value={test} onChange={(event) => setTest(event.target.value)}>
            <option value="Test 1">Test 1</option>
            <option value="Test 2">Test 2</option>
            <option value="Test 3">Test 3</option>
            <option value="Test 4">Test 4</option>
          </select>

          <label className="field-label" htmlFor="pdfUpload">
            Upload PDF
          </label>
          <input
            id="pdfUpload"
            ref={pdfInputRef}
            type="file"
            accept="application/pdf"
            onChange={(event) => setPdfFile(event.target.files?.[0] || null)}
          />

          <label className="field-label" htmlFor="audioUpload">
            Upload MP3
          </label>
          <input
            id="audioUpload"
            ref={audioInputRef}
            type="file"
            accept="audio/mpeg"
            onChange={(event) => setAudioFile(event.target.files?.[0] || null)}
          />

          <button onClick={handlePublish} disabled={isPublishing}>
            {isPublishing ? "Publishing..." : "Publish"}
          </button>

          {isPublishing ? (
            <div className="upload-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${uploadProgress}%` }} />
              </div>
              <p>
                {uploadStage} • {uploadProgress}%
              </p>
            </div>
          ) : null}

          {feedback ? <p className="feedback">{feedback}</p> : null}
        </div>
      </div>
    </>
  );
}

export default Teacher;