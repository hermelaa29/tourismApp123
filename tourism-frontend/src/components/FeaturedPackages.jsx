import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function FeaturedPackages() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  // 🔐 CHECK LOGIN BEFORE ALLOWING BOOKING
  const goToDashboardOrLogin = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      // Redirect to login + return back to dashboard after login
      navigate("/login", { state: { from: "/dashboard" } });
    } else {
      navigate("/dashboard");
    }
  };

  const packages = [
    {
      title: "Lalibela Heritage Tour",
      location: "Northern Ethiopia",
      price: "$450",
      days: "3 Days",
      rating: 5,
      color: "#078930",
    },
    {
      title: "Simien Mountains Adventure",
      location: "Amhara Region",
      price: "$620",
      days: "5 Days",
      rating: 4,
      color: "#F2C200",
    },
    {
      title: "Danakil Depression Trip",
      location: "Afar Region",
      price: "$780",
      days: "4 Days",
      rating: 5,
      color: "#D91111",
    },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Featured Packages</h2>

      <div style={styles.grid}>
        {packages.map((p, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              ...styles.card,
              border: `1px solid ${p.color}55`,
              boxShadow:
                hovered === i
                  ? `0 0 25px ${p.color}55, 0 0 40px rgba(0,0,0,0.2)`
                  : "0 10px 25px rgba(0,0,0,0.15)",
              transform:
                hovered === i
                  ? "translateY(-12px) scale(1.05)"
                  : "translateY(0) scale(1)",
              background: `linear-gradient(
                135deg,
                rgba(255,255,255,0.25),
                rgba(255,255,255,0.08)
              )`,
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              transition: "all 0.35s ease",
            }}
          >
            <h3 style={{ ...styles.name, color: p.color }}>{p.title}</h3>

            <p style={styles.location}>📍 {p.location}</p>

            <div style={styles.details}>
              <span>⏱ {p.days}</span>
              <span style={{ color: p.color, fontWeight: "700" }}>
                ⭐ {p.rating}/5
              </span>
            </div>

            <div style={styles.price}>{p.price}</div>

            {/* BOOK NOW with LOGIN CHECK */}
            <button
              style={{
                ...styles.button,
                background: `linear-gradient(90deg, ${p.color}, #111)`,
              }}
              onClick={goToDashboardOrLogin}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "90px 20px",
    background: "linear-gradient(135deg, #ffe6f0, #f7f9fc)",
    textAlign: "center",
  },

  title: {
    fontSize: "34px",
    fontWeight: "900",
    marginBottom: "50px",
    color: "#078930",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  },

  card: {
    width: "300px",
    borderRadius: "18px",
    padding: "25px",
    textAlign: "left",
    cursor: "pointer",
  },

  name: {
    fontSize: "18px",
    fontWeight: "800",
    marginBottom: "10px",
  },

  location: {
    fontSize: "13px",
    color: "#333",
    marginBottom: "15px",
  },

  details: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    marginBottom: "15px",
    color: "#444",
  },

  price: {
    fontSize: "20px",
    fontWeight: "900",
    marginBottom: "15px",
    color: "#111",
  },

  button: {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default FeaturedPackages;