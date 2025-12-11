import React, { useState } from "react";
import axios from "axios";
import "./login.css";

function Login() {
  const [user, setUser] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/login", user);
    alert("Login data sent to server!");
  };

  return (
    <div className="agri-login-page">
      <div className="agri-card">
        <div className="agri-header">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1998/1998610.png"
            alt="Agri Logo"
            className="agri-logo"
          />
          <h1>🌱 KR AgriSolution</h1>
          <p>Connecting Farmers with Smart Solutions</p>
        </div>

        <form onSubmit={handleSubmit} className="agri-form">
          <h2>👨‍🌾 Farmer Login</h2>

          <div className="input-group">
            <label>👨‍🌾 Farmer ID / Username</label>
            <input
              name="username"
              placeholder="Enter your Farmer ID"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>🌾 Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter Password"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn agri-btn">
            🚜 Login
          </button>
        </form>

        <div className="social-login">
          <p>Or login using</p>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="btn fb"
          >
            🌿 Facebook
          </a>
          <a
            href="https://google.com"
            target="_blank"
            rel="noreferrer"
            className="btn google"
          >
            🌍 Google
          </a>
        </div>

        <div className="extra-link">
          <p>
            New Farmer? <a href="/register">🌾 Register Here</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
