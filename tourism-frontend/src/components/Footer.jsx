import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaTelegram,
} from "react-icons/fa6";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* BRAND */}
        <div style={styles.column}>
          <h2 style={styles.logo}>Navigate Ethiopia</h2>
          <p style={styles.text}>
            Discover Ethiopia’s beauty, culture, and history.
            Your journey starts here.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Quick Links</h3>

          <span style={styles.link} onClick={() => navigate("/")}>Home</span>

          <span style={styles.link} onClick={() => navigate("/destinations")}>
            Destinations
          </span>

          <span style={styles.link} onClick={() => navigate("/dashboard")}>
            Book Trip
          </span>

          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </div>

        {/* CONTACT */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Contact</h3>
          <p style={styles.text}>📍 Addis Ababa, Ethiopia</p>
          <p style={styles.text}>📞 +251 900 000 000</p>
          <p style={styles.text}>✉ info@navigateethiopia.com</p>
        </div>

        {/* SOCIAL */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Follow Us</h3>

          <div style={styles.socials}>
            {/* Facebook */}
            <span
              style={styles.social}
              onMouseEnter={(e) => {
                e.target.style.color = "#078930";
                e.target.style.transform = "scale(1.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#fff";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaFacebookF />
            </span>

            {/* Instagram */}
            <span
              style={styles.social}
              onMouseEnter={(e) => {
                e.target.style.color = "#F2C200";
                e.target.style.transform = "scale(1.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#fff";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaInstagram />
            </span>

            {/* Twitter / X */}
            <span
              style={styles.social}
              onMouseEnter={(e) => {
                e.target.style.color = "#D91111";
                e.target.style.transform = "scale(1.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#fff";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaXTwitter />
            </span>

            {/* Telegram */}
            <span
              style={styles.social}
              onMouseEnter={(e) => {
                e.target.style.color = "#078930";
                e.target.style.transform = "scale(1.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#fff";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaTelegram />
            </span>
          </div>
        </div>
      </div>

      {/* ACCENT BAR */}
      <div style={styles.accent}></div>

      {/* COPYRIGHT */}
      <div style={styles.bottom}>
        © {new Date().getFullYear()} Navigate Ethiopia. All rights reserved.
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#0f0f0f",
    color: "#fff",
    paddingTop: "60px",
    marginTop: "50px",
  },

  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "30px",
    padding: "0 40px",
  },

  column: {
    flex: "1",
    minWidth: "200px",
  },

  logo: {
    color: "#078930",
    fontWeight: "900",
    fontSize: "20px",
    marginBottom: "10px",
  },

  heading: {
    color: "#F2C200",
    marginBottom: "12px",
    fontSize: "16px",
  },

  text: {
    fontSize: "13px",
    color: "#ccc",
    lineHeight: "1.6",
  },

  link: {
    display: "block",
    fontSize: "13px",
    color: "#ccc",
    marginBottom: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  socials: {
    display: "flex",
    gap: "14px",
    fontSize: "18px",
  },

  social: {
    cursor: "pointer",
    transition: "0.3s",
    fontSize: "18px",
  },

  accent: {
    marginTop: "40px",
    height: "4px",
    background: "linear-gradient(90deg, #078930, #F2C200, #D91111)",
  },

  bottom: {
    textAlign: "center",
    padding: "15px",
    fontSize: "12px",
    color: "#aaa",
  },
};

export default Footer;