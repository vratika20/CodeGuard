import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  UploadCloud,
  ArrowLeft,
  FileCode
} from "lucide-react";

import "../styles/upload.css";

function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState("");

  // 🔹 Fetch assignments
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await axios.get("/api/teacher/all");
      setAssignments(res.data);
    } catch (err) {
      console.log("Error fetching assignments", err);
    }
  };

  // 🔹 Upload handler
  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a Python file.");
      return;
    }

    if (!selectedAssignment) {
      setMessage("Please select an assignment.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("assignment_id", selectedAssignment);

    try {
      setLoading(true);
      setMessage("");

      const token = localStorage.getItem("token");

      await axios.post("/api/upload/submit", formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage("File uploaded successfully!");
      setFile(null);

    } catch (error) {
      console.log(error);
      setMessage("Upload failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">

      <div className="upload-box">

        {/* 🔹 Back Button */}
        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* 🔹 Icon */}
        <UploadCloud size={48} className="upload-icon" />

        <h2>Upload Assignment</h2>
        <p>Only Python (.py) files allowed</p>

        {/* 🔥 ASSIGNMENT SELECT */}
        <div className="assignment-container">
          <label className="assignment-label">
            Select Assignment
          </label>

          <select
            className="assignment-dropdown"
            value={selectedAssignment}
            onChange={(e) => setSelectedAssignment(e.target.value)}
          >
            <option value="">Choose Assignment</option>

            {assignments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
          </select>
        </div>

        {/* 🔹 FILE INPUT */}
        <label className="file-label">
          <FileCode size={18} />
          {file ? file.name : "Choose File"}

          <input
            type="file"
            accept=".py"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* 🔹 BUTTON */}
        <button
          className="upload-btn"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload File"}
        </button>

        {/* 🔹 MESSAGE */}
        {message && (
          <p className="upload-msg">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default Upload;