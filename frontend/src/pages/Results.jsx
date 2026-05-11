import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft } from "lucide-react";
import "../styles/results.css";

function Results() {
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("Select an assignment to view results");

  // 🔥 NEW STATES
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState("");

  // 🔥 FETCH ASSIGNMENTS ON LOAD
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await axios.get("/api/teacher/all");
      setAssignments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 FETCH RESULTS BASED ON ASSIGNMENT
  const fetchResults = async (assignmentId) => {
    if (!assignmentId) return;

    try {
      const res = await axios.get(
        `/api/plagiarism/check?assignment_id=${assignmentId}`
      );

      console.log("DATA:", res.data);

      if (!res.data || res.data.length === 0) {
        setResults([]);
        setMessage("No plagiarism reports available.");
      } else {
        setResults(res.data);
        setMessage("");
      }

    } catch (error) {
      console.log(error);
      setMessage("Error fetching results");
    }
  };

  const riskLevel = (score) => {
    if (score >= 70) return "High";
    if (score >= 40) return "Medium";
    return "Low";
  };

  return (
    <div className="results-page">
      <div className="results-box">

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <h2>Plagiarism Results</h2>

        {/* 🔥 ASSIGNMENT DROPDOWN */}
        <select
          className="assignment-dropdown"
          value={selectedAssignment}
          onChange={(e) => {
            const value = e.target.value;
            setSelectedAssignment(value);
            fetchResults(value);
          }}
        >
          <option value="">Select Assignment</option>

          {assignments.map((a) => (
            <option key={a.id} value={a.id}>
              {a.title}
            </option>
          ))}
        </select>

        {/* MESSAGE */}
        {message && <p>{message}</p>}

        {/* TABLE */}
        {results.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>File 1</th>
                <th>File 2</th>
                <th>Similarity</th>
                <th>Risk</th>
              </tr>
            </thead>

            <tbody>
              {results.map((item, index) => (
                <tr key={index}>
                  <td>{item.file1}</td>
                  <td>{item.file2}</td>
                  <td>{item.similarity_percent}%</td>
                  <td>{riskLevel(item.similarity_percent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
}

export default Results;