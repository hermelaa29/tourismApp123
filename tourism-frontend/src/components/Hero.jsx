import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 600);
      setIsTablet(width >= 600 && width < 1024);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const dynamicHeadingSize = isMobile ? "34px" : isTablet ? "48px" : "65px";
  const dynamicSubSize = isMobile ? "16px" : isTablet ? "20px" : "24px";

  // ✅ NEW: check login
  const isLoggedIn = !!localStorage.getItem("token");

  // ✅ NEW: handle button click
  const handleBookNow = () => {
    if (isLoggedIn) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <section style={styles.heroWrapper}>
      {/* YouTube Background */}
      <div style={styles.videoContainer}>
        <iframe
          style={styles.iframe}
          src="https://www.youtube.com/embed/qrRQKW2-HRY?autoplay=1&mute=1&controls=0&loop=1&playlist=qrRQKW2-HRY&modestbranding=1&rel=0"
          title="Ethiopia Tourism Video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
        ></iframe>
      </div>

      {/* Overlay */}
      <div style={styles.overlay}></div>

      {/* Content */}
      <div style={styles.content}>
        <h1 style={{ ...styles.heading, fontSize: dynamicHeadingSize }}>
          Discover Ethiopia
        </h1>

        <p style={{ ...styles.subheading, fontSize: dynamicSubSize }}>
          Explore ancient history, breathtaking landscapes, and vibrant traditions.
        </p>

        {/* ✅ ONLY ONE BUTTON NOW */}
        <div style={styles.buttonContainer}>
          <button
            style={styles.bookBtn}
            onClick={handleBookNow}
            onMouseEnter={(e) =>
              (e.target.style.background = "#056d2a")
            }
            onMouseLeave={(e) =>
              (e.target.style.background = "#078930")
            }
          >
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}

const styles = {
  heroWrapper: {
    position: "relative",
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "#fff",
  },

  videoContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "120vw",
    height: "120vh",
    transform: "translate(-50%, -50%)",
    zIndex: -2,
  },

  iframe: {
    width: "100%",
    height: "100%",
    border: "none",
    pointerEvents: "none",
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    zIndex: -1,
  },

  content: {
    maxWidth: "900px",
    padding: "20px",
  },

  heading: {
    fontWeight: "900",
    marginBottom: "20px",
    background: "linear-gradient(90deg, #078930, #fcd116, #dc1c13)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    textShadow: "0 5px 20px rgba(0,0,0,0.5)",
  },

  subheading: {
    marginBottom: "30px",
    lineHeight: "1.6",
    color: "#f1f1f1",
  },

  buttonContainer: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  /* ✅ NEW BOOK BUTTON */
  bookBtn: {
    padding: "14px 32px",
    backgroundColor: "#078930",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Hero;