import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Users,
  FileText,
  AlertTriangle,
  LogOut,
  Shield
} from "lucide-react";

import "../styles/dashboard.css";

function TeacherDashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  // 🔹 STATES
  const [students, setStudents] = useState(0);
  const [submissions, setSubmissions] = useState(0);
  const [risk, setRisk] = useState(0);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignments, setAssignments] = useState([]);

  const [loading, setLoading] = useState(false);

  // 🔹 LOGOUT
  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  // 🔹 LOAD DATA
  useEffect(() => {
    fetchStats();
    fetchAssignments();
  }, []);

  // 🔹 FETCH STATS
  const fetchStats = async () => {
    try {
      const res = await axios.get("/api/teacher/stats");

      setStudents(res.data.total_students || 0);
      setSubmissions(res.data.submissions || 0);
      setRisk(res.data.high_risk || 0);

    } catch (err) {
      console.log("Stats error:", err);
    }
  };

  // 🔹 FETCH ASSIGNMENTS
  const fetchAssignments = async () => {
    try {
      const res = await axios.get("/api/teacher/all");
      setAssignments(res.data || []);
    } catch (err) {
      console.log("Assignment fetch error:", err);
    }
  };

  // 🔹 CREATE ASSIGNMENT
  const createAssignment = async () => {
    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post("/api/teacher/create", {
        title,
        description
      });

      setTitle("");
      setDescription("");

      fetchAssignments();
      fetchStats();

    } catch (err) {
      console.log("Create error:", err);
      alert("Failed to create assignment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">

      {/* 🔹 SIDEBAR */}
      <div className="sidebar">
        <div className="logo-area">
          <Shield size={22} />
          <span>CodeGuard</span>
        </div>

        <button className="menu active">
          <Users size={18} />
          Faculty Panel
        </button>

        <button
          className="menu"
          onClick={() => navigate("/results")}
        >
          <FileText size={18} />
          Reports
        </button>

        <button className="menu">
          <AlertTriangle size={18} />
          Alerts
        </button>
      </div>

      {/* 🔹 MAIN CONTENT */}
      <div className="main-content">

        {/* 🔹 TOP BAR */}
        <div className="topbar">
          <h2>Welcome, {name}</h2>

          <button className="logout-btn" onClick={logout}>
            <LogOut size={18} />
          </button>
        </div>

        <p className="subtitle">
          Monitor student submissions and plagiarism analytics.
        </p>

        {/* 🔹 STATS CARDS */}
        <div className="card-grid">

          <div className="card">
            <h3>Total Students</h3>
            <p>{students} Registered</p>
          </div>

          <div className="card">
            <h3>Submissions</h3>
            <p>{submissions} Files Uploaded</p>
          </div>

          <div className="card">
            <h3>High Risk Cases</h3>
            <p>{risk} Similarity Alerts</p>
          </div>

        </div>

        {/* 🔥 BOTTOM SECTION */}
        <div className="teacher-bottom">

          {/* CREATE ASSIGNMENT */}
          <div className="assignment-section">
            <h3>Create Assignment</h3>

            <input
              className="input-field"
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="textarea-field"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button
              className="create-btn"
              onClick={createAssignment}
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Assignment"}
            </button>
          </div>

          {/* ASSIGNMENT LIST */}
          <div className="assignment-list">
            <h3>All Assignments</h3>

            {assignments.length === 0 ? (
              <p className="no-data">No assignments yet</p>
            ) : (
              assignments.map((a) => (
                <div key={a.id} className="assignment-card">
                  <h4>{a.title}</h4>
                  <p>{a.description}</p>
                </div>
              ))
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default TeacherDashboard;