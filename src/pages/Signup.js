import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Form.css";
import shopping from "./shopping.png";
import SimpleHeader from "./SimpleHeader";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // <-- Place the handleSignup function here
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.message || "Signup failed.");
        return;
      }
      alert(data.message);
      navigate("/");
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while signing up.");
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
          <h2>Create an account</h2>
          <p>Enter your details below</p>
          {/* Attach handleSignup to form */}
          <form className="form-box" onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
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
              Create Account
            </button>
          </form>
          <p className="form-footer">
            Already have an account? <Link to="/">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
