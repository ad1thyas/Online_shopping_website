import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import shopping from "./shopping.png";
import SimpleHeader from "./SimpleHeader";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed.");
        return;
      }

      // If your backend sends a token or user info
      if (data.user) {
        localStorage.setItem("loggedInUser", JSON.stringify(data.user));
      }
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      alert(data.message || `Welcome, ${data.user?.name || "User"}!`);
      navigate("/home");
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while logging in.");
    }
  };

  return (
    <div>
      <SimpleHeader />
      <div className="login-page-layout">
        <div className="login-image-container">
          <img src={shopping} alt="Online Shopping" />
        </div>

        <div className="form-container">
          <h2>Log in to your account</h2>
          <p>Enter your email and password</p>

          <form className="form-box" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              Log In
            </button>
          </form>

          <p className="form-footer">
            Don’t have an account? <a href="/signup">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
