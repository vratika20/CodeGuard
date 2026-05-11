import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  LayoutDashboard,
  Upload,
  FileText,
  LogOut,
  Shield
} from "lucide-react";

import "../styles/dashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  const [totalUploads, setTotalUploads] = useState(0);
  const [latestScore, setLatestScore] = useState(0);
  const [status, setStatus] = useState("Loading...");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("/api/dashboard/stats", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setTotalUploads(res.data.total_uploads || 0);
      setLatestScore(res.data.latest_score || 0);
      setStatus(res.data.status || "No Data");

    } catch (error) {
      console.error("Dashboard fetch error:", error);
      setStatus("Error loading data");
    }
  };

  return (
    <div className="dashboard-layout">

      <div className="sidebar">
        <div className="logo-area">
          <Shield size={22} />
          <span>CodeGuard</span>
        </div>

        <button className="menu active">
          <LayoutDashboard size={18} />
          Dashboard
        </button>

        <button
          className="menu"
          onClick={() => navigate("/upload")}
        >
          <Upload size={18} />
          Upload
        </button>

        <button
          className="menu"
          onClick={() => navigate("/results")}
        >
          <FileText size={18} />
          Results
        </button>
      </div>

      <div className="main-content">
        <div className="topbar">
          <h2>Welcome, {name}</h2>

          <button
            className="logout-btn"
            onClick={logout}
          >
            <LogOut size={18} />
          </button>
        </div>

        <p className="subtitle">
          Upload assignments and view plagiarism reports.
        </p>

        <div className="card-grid">

          <div className="card">
            <h3>Total Uploads</h3>
            <p>{totalUploads} Files Submitted</p>
          </div>

          <div className="card">
            <h3>Latest Score</h3>
            <p>{latestScore}% Similarity</p>
          </div>

          <div className="card">
            <h3>Status</h3>
            <p>{status}</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default StudentDashboard;