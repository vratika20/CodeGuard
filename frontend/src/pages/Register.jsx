import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Shield } from "lucide-react";
import "../styles/login.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "student"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/api/auth/register", formData);

      setMessage("Registration successful!");

      setTimeout(() => {
        navigate("/");
      }, 1200);

    } catch (error) {
      setMessage("Registration failed.");
    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <div className="logo-section">
          <Shield size={40} />
          <h1>Create Account</h1>
          <p>Join CodeGuard Platform</p>
        </div>

        <form onSubmit={handleRegister}>

          <div className="input-group">
            <input
              type="text"
              name="full_name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <select
              name="role"
              onChange={handleChange}
              value={formData.role}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>

          <button type="submit">Register</button>

        </form>

        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
            cursor: "pointer",
            color: "#2563eb"
          }}
          onClick={() => navigate("/")}
        >
          Already have an account? Login
        </p>

        {message && <p className="error">{message}</p>}

      </div>

    </div>
  );
}

export default Register;