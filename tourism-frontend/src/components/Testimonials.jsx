import React, { useState, useEffect } from "react";

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  const reviews = [
    {
      name: "Sarah M.",
      country: "USA",
      text: "Ethiopia was life-changing! The landscapes are breathtaking and full of history.",
      color: "#078930",
    },
    {
      name: "Daniel K.",
      country: "UK",
      text: "Super smooth booking experience and amazing destinations.",
      color: "#F2C200",
    },
    {
      name: "Amina H.",
      country: "Kenya",
      text: "Lalibela and Simien Mountains were unforgettable experiences.",
      color: "#D91111",
    },
    {
      name: "Michael T.",
      country: "Canada",
      text: "One of the best travel experiences I’ve ever had.",
      color: "#078930",
    },
    {
      name: "Elena R.",
      country: "Germany",
      text: "Beautiful culture, amazing food, and friendly people.",
      color: "#F2C200",
    },
  ];

  const triggerAnimation = (newIndex) => {
    setAnimate(false);

    setTimeout(() => {
      setIndex(newIndex);
      setAnimate(true);
    }, 150);
  };

  const next = () => {
    triggerAnimation((index + 1) % reviews.length);
  };

  const prev = () => {
    triggerAnimation((index - 1 + reviews.length) % reviews.length);
  };

  const current = reviews[index];

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>What Travelers Say</h2>

      <div style={styles.wrapper}>
        <button style={styles.arrow} onClick={prev}>
          ◀
        </button>

        {/* CARD */}
        <div
          style={{
            ...styles.card,
            opacity: animate ? 1 : 0,
            transform: animate
              ? "translateX(0px) scale(1)"
              : "translateX(30px) scale(0.95)",
          }}
        >
          <div style={{ ...styles.quote, color: current.color }}>❝</div>

          <p style={styles.text}>{current.text}</p>

          <div style={styles.footer}>
            <div
              style={{
                ...styles.avatar,
                background: current.color,
              }}
            >
              {current.name.charAt(0)}
            </div>

            <div>
              <div style={styles.name}>{current.name}</div>
              <div style={styles.country}>{current.country}</div>
            </div>
          </div>
        </div>

        <button style={styles.arrow} onClick={next}>
          ▶
        </button>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 20px",
    background: "#f7f9fc",
    textAlign: "center",
  },

  title: {
    fontSize: "30px",
    fontWeight: "900",
    marginBottom: "40px",
    color: "#078930",
  },

  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px",
  },

  arrow: {
    fontSize: "18px",
    background: "#078930",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer",
    transition: "0.3s",
  },

  card: {
    width: "100%",
    maxWidth: "500px",
    padding: "25px",
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(10px)",
    borderRadius: "18px",
    textAlign: "center",
    transition: "all 0.4s ease",
  },

  quote: {
    fontSize: "35px",
    fontWeight: "bold",
    lineHeight: "1",
  },

  text: {
    color: "#444",
    margin: "15px 0 20px",
    lineHeight: "1.6",
    fontSize: "14px",
  },

  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },

  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },

  name: {
    fontWeight: "700",
    fontSize: "14px",
  },

  country: {
    fontSize: "12px",
    color: "#777",
  },
};

export default Testimonials;