import React from "react";
import { useNavigate } from "react-router-dom";

function CTA() {
  const navigate = useNavigate();

  // 🔐 LOGIN CHECK FUNCTION
  const goToDashboardOrLogin = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { state: { from: "/dashboard" } });
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        <h2 style={styles.title}>Ready to Explore Ethiopia?</h2>

        <p style={styles.text}>
          Discover ancient history, breathtaking landscapes, and unforgettable adventures.
          Start your journey today and experience Ethiopia like never before.
        </p>

        <div style={styles.buttonRow}>
          <button
            style={styles.exploreBtn}
            onClick={() => navigate("/destinations")}
          >
            Explore Destinations
          </button>

          {/* 🔐 BOOK BUTTON WITH LOGIN CHECK */}
          <button
            style={styles.bookBtn}
            onClick={goToDashboardOrLogin}
          >
            Book Your Trip
          </button>
        </div>
      </div>
    </section>
  );
}

const baseBtn = {
  padding: "14px 28px",
  borderRadius: "10px",
  fontWeight: "bold",
  cursor: "pointer",
  border: "none",
  transition: "all 0.35s ease",
  transform: "scale(1)",
};

const styles = {
  section: {
    position: "relative",
    padding: "120px 20px",
    textAlign: "center",
    backgroundImage:
      "url('https://cdn1.matadornetwork.com/blogs/1/2021/01/Ethiopia-landscape-5.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    color: "#fff",
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.55)",
    zIndex: 1,
  },

  container: {
    position: "relative",
    zIndex: 2,
    maxWidth: "800px",
    margin: "0 auto",
  },

  title: {
    fontSize: "38px",
    fontWeight: "900",
    marginBottom: "20px",
    color: "#F2C200",
  },

  text: {
    fontSize: "16px",
    marginBottom: "35px",
    lineHeight: "1.6",
    color: "#f5f5f5",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },

  exploreBtn: {
    ...baseBtn,
    background: "#F2C200",
    color: "#000",
  },

  bookBtn: {
    ...baseBtn,
    background: "#078930",
    color: "#fff",
  },
};

// Hover effects
const addHoverEffects = () => {
  document.querySelectorAll("button").forEach((btn) => {
    btn.onmouseenter = () => {
      btn.style.transform = "scale(1.08)";
      btn.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
      btn.style.filter = "brightness(1.1)";
    };

    btn.onmouseleave = () => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
      btn.style.filter = "brightness(1)";
    };
  });
};

setTimeout(addHoverEffects, 300);

export default CTA;