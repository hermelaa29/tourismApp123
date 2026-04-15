import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import "../styles/auth.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      alert("Password must be at least 6 characters and include letters and numbers");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");

        alert(data.message);
        navigate("/login");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",

        backgroundImage:
          "url('https://absoluteethiopia.com/wp-content/uploads/2025/08/Ethiopia-Lalibela.-Monolithic-church-of-Saint-George-Bet-Giyorgis-in-Amharic-in-the-shape-of-a-cross-1-scaled.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* SIGNUP CARD */}
      <div
        style={{
          width: "380px",
          padding: "32px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow: "0 12px 50px rgba(0,0,0,0.35)",
          color: "white",
          position: "relative",

          display: "flex",
          flexDirection: "column",
          alignItems: "center", // ✅ CENTER CARD CONTENT
          gap: "14px",
        }}
      >
        {/* CLOSE BUTTON */}
        <div className="close-icon" onClick={() => navigate("/")}>
          <FaTimes />
        </div>

        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Create Account
        </h2>

        {/* INPUT WRAPPER (CENTER FIX) */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />
        </div>

        {/* BUTTON CENTER */}
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <button onClick={handleSubmit} style={buttonStyle}>
            Signup
          </button>
        </div>

        <p style={{ textAlign: "center", fontSize: "13px" }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#F2C200", fontWeight: "bold" }}>
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

/* INPUT STYLE */
const inputStyle = {
  width: "90%", // ✅ clean centered look
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.25)",
  outline: "none",
  background: "rgba(255,255,255,0.9)",
  fontSize: "14px",
  fontWeight: "500",
  color: "#222",
};

/* BUTTON STYLE */
const buttonStyle = {
  width: "90%", // ✅ match login style
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px",
  color: "white",
  background: "linear-gradient(90deg,#078930,#F2C200,#D91113)",
  transition: "0.3s",
};

export default Signup;