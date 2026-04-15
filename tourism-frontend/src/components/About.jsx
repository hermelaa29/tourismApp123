import React, { useEffect } from "react";

function About() {

  // ✅ FIXED KEYFRAME INJECTION (REPLACES insertRule)
  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-12px); }
        100% { transform: translateY(0px); }
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <section style={styles.container}>
      <div style={styles.contentWrapper}>

        {/* TEXT */}
        <div style={styles.textSection}>
          <h2 style={styles.title}>Discover Ethiopia</h2>

          <p style={styles.description}>
            Ethiopia is a land of ancient history, breathtaking landscapes,
            vibrant cultures, and warm hospitality. From the rock-hewn churches
            of Lalibela to the majestic Simien Mountains and the colorful tribes
            of the Omo Valley, Ethiopia offers an unforgettable journey.
          </p>

          <p style={styles.description}>
            Explore timeless beauty, deep traditions, and unique experiences
            found nowhere else in the world.
          </p>
        </div>

        {/* IMAGE */}
        <div style={styles.imageWrapper}>
          <img
            src="https://cdn1.matadornetwork.com/blogs/1/2021/01/Ethiopia-landscape-3.jpg"
            alt="Lalibela - St. George Church"
            style={styles.image}
          />
        </div>

      </div>
    </section>
  );
}

const floatAnimation = {
  animation: "float 4s ease-in-out infinite",
};

const styles = {
  container: {
    backgroundColor: "#ffe6f2",
    padding: "70px 20px",
    display: "flex",
    justifyContent: "center",
  },

  contentWrapper: {
    maxWidth: "1200px",
    width: "100%",
    display: "flex",
    gap: "40px",
    alignItems: "center",
    flexWrap: "wrap",
  },

  textSection: {
    flex: 1,
    minWidth: "280px",
  },

  title: {
    fontSize: "34px",
    fontWeight: "bold",
    marginBottom: "15px",
    background: "linear-gradient(to right, #078930, #fcd116, #dc1c13)",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },

  description: {
    fontSize: "16px",
    lineHeight: 1.6,
    color: "#444",
    marginBottom: "12px",
  },

  imageWrapper: {
    flex: 1,
    minWidth: "280px",
    display: "flex",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    maxWidth: "450px",
    borderRadius: "15px",
    objectFit: "cover",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    ...floatAnimation,
  },
};

export default About;