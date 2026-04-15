import React from "react";
import { useNavigate } from "react-router-dom";

function Destinations() {
  const navigate = useNavigate();

  const places = [
    {
      title: "Lalibela Rock Churches",
      desc: "UNESCO World Heritage site carved entirely from rock.",
      video:
        "https://www.youtube.com/embed/5n40j4FCq60?autoplay=1&mute=1&controls=0&loop=1&playlist=5n40j4FCq60",
    },
    {
      title: "Simien Mountains",
      desc: "Dramatic cliffs and rare wildlife in Ethiopia.",
      video:
        "https://www.youtube.com/embed/JsFjfzqB4w4?autoplay=1&mute=1&controls=0&loop=1&playlist=JsFjfzqB4w4",
    },
    {
      title: "Omo Valley Tribes",
      desc: "Ancient cultures and rich tribal traditions.",
      video:
        "https://www.youtube.com/embed/3rUOQMYXZDs?autoplay=1&mute=1&controls=0&loop=1&playlist=3rUOQMYXZDs",
    },
    {
      title: "Danakil Depression",
      desc: "One of the hottest and most surreal places on Earth.",
      video:
        "https://www.youtube.com/embed/iep46HsnCFE?autoplay=1&mute=1&controls=0&loop=1&playlist=iep46HsnCFE",
    },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Explore Ethiopia 🇪🇹</h2>

      <div style={styles.grid}>
        {places.map((place, i) => (
          <div key={i} style={styles.card}>
            <iframe
              src={place.video}
              style={styles.video}
              title={place.title}
              frameBorder="0"
              allow="autoplay; encrypted-media"
            />

            <div style={styles.overlay}>
              <h3 style={styles.cardTitle}>{place.title}</h3>
              <p style={styles.desc}>{place.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.buttonContainer}>
        <button
          style={styles.globalButton}
          onClick={() => navigate("/destinations")}
        >
          See More Destinations →
        </button>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 20px",
    background: "#f8fafc",
    textAlign: "center",
  },

  title: {
    fontSize: "34px",
    fontWeight: "900",
    marginBottom: "40px",
    background: "linear-gradient(90deg, #078930, #F2C200, #D91111)",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  },

  card: {
    width: "250px",
    height: "420px",
    position: "relative",
    borderRadius: "16px",
    overflow: "hidden",
    background: "#000",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    cursor: "pointer",
  },

  video: {
    width: "100%",
    height: "100%",
    border: "none",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    padding: "14px 12px", // ✅ FIXED spacing
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(8px)",
    borderTop: "2px solid rgba(242, 194, 0, 0.6)",
    textAlign: "center",
    boxSizing: "border-box",
  },

  cardTitle: {
    color: "#F2C200",
    fontSize: "14px",
    fontWeight: "800",
    marginBottom: "4px",
  },

  desc: {
    color: "#fff",
    fontSize: "12px",
    lineHeight: "1.4",
    textAlign: "center",
    margin: 0,
    padding: "0 6px", // ✅ FIXED inner spacing
  },

  buttonContainer: {
    marginTop: "40px",
  },

  globalButton: {
    padding: "14px 28px",
    background: "#078930",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Destinations;  