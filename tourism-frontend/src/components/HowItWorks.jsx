import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function HowItWorks() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    setLoaded(true);
  }, []);

  // --- LOGIN CHECK LOGIC ---
  const goToDashboardOrLogin = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { state: { from: "/dashboard" } });
    } else {
      navigate("/dashboard");
    }
  };

  const steps = [
    {
      icon: "🌍",
      title: "Explore Destinations",
      desc: "Browse Ethiopia’s most beautiful places from culture to nature.",
      action: () => navigate("/destinations"),
      color: "#078930",
    },
    {
      icon: "📅",
      title: "Book Your Trip",
      desc: "Choose your destination, pick a date, and confirm booking easily.",
      action: goToDashboardOrLogin, // <-- updated!
      color: "#F2C200",
    },
    {
      icon: "🏔️",
      title: "Enjoy Ethiopia",
      desc: "Experience unforgettable journeys, culture, food, and adventure.",
      action: () => alert("Enjoy your journey ✨"),
      color: "#D91111",
    },
  ];

  const glowShadow =
    "0 0 15px rgba(7,137,48,0.5), 0 0 25px rgba(242,194,0,0.4), 0 0 35px rgba(217,17,17,0.3)";

  return (
    <section style={styles.section}>
      <h2
        style={{
          ...styles.title,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
        }}
      >
        How It Works
      </h2>

      <div style={styles.grid}>
        {steps.map((step, i) => {
          const isHovered = hovered === i;

          return (
            <div
              key={i}
              onClick={step.action}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                ...styles.card,
                borderTop: `4px solid ${step.color}`,

                transform: isHovered
                  ? "translateY(-10px) scale(1.05)"
                  : "translateY(0) scale(1)",

                boxShadow: isHovered
                  ? glowShadow
                  : "0 10px 20px rgba(0,0,0,0.1)",

                background: isHovered
                  ? "linear-gradient(135deg, rgba(7,137,48,0.08), rgba(242,194,0,0.08), rgba(217,17,17,0.08))"
                  : "#fff",

                transition: "all 0.4s ease",
                opacity: loaded ? 1 : 0,
                transformOrigin: "center",
              }}
            >
              <div style={{ ...styles.icon, color: step.color }}>
                {step.icon}
              </div>

              <h3 style={{ ...styles.cardTitle, color: step.color }}>
                {step.title}
              </h3>

              <p style={styles.desc}>{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 20px",
    background: "#ffe6f0",
    textAlign: "center",
  },

  title: {
    fontSize: "32px",
    fontWeight: "900",
    marginBottom: "40px",
    color: "#078930",
    transition: "all 0.6s ease",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  },

  card: {
    width: "280px",
    background: "#fff",
    borderRadius: "14px",
    padding: "25px",
    cursor: "pointer",
  },

  icon: {
    fontSize: "40px",
    marginBottom: "10px",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "800",
    marginBottom: "10px",
  },

  desc: {
    fontSize: "14px",
    color: "#444",
    lineHeight: "1.5",
  },
};

export default HowItWorks;