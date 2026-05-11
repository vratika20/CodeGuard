import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Shield, Mail, Lock } from "lucide-react";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/api/auth/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("role", res.data.role);

      navigate("/dashboard");

    } catch (error) {
      setMessage("Invalid login credentials");
    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <div className="logo-section">
          <Shield size={40} />
          <h1>CodeGuard</h1>
          <p>Secure Code Plagiarism Detection</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Login</button>

        </form>

        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
            cursor: "pointer",
            color: "#2563eb",
            fontSize: "14px"
          }}
          onClick={() => navigate("/register")}
        >
          Create New Account
        </p>

        {message && <p className="error">{message}</p>}

      </div>

    </div>
  );
}

export default Login;