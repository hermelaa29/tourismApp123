import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("Lalibela");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(1);
  const [hovered, setHovered] = useState(false);

  const prices = {
    Lalibela: 300,
    "Simien Mountains": 400,
    "Danakil Depression": 500,
    "Omo Valley": 450,
    Axum: 350,
    "Harar Jugol": 320,
    "Blue Nile Falls": 280,
    "Bale Mountains": 370,
    "Lake Tana Monasteries": 310,
    "Sof Omar Cave": 330,
    "Konso Cultural Landscape": 290,
    "Awash National Park": 340,
  };

  const totalPrice = prices[destination] * people || 0;

  const handleBooking = async () => {
    if (!date) return alert("Please select a travel date");

    const token = localStorage.getItem("token");
    if (!token) return alert("Please login first");

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          destination,
          date,
          guests: people,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("🎉 Booking Confirmed!");
        navigate("/profile");
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while booking");
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* ❌ CLOSE BUTTON */}
      <button style={styles.closeBtn} onClick={() => navigate("/")}>
        ✕
      </button>

      <div style={styles.videoContainer}>
        <iframe
          style={styles.iframe}
          src="https://www.youtube.com/embed/qrRQKW2-HRY?autoplay=1&mute=1&controls=0&loop=1&playlist=qrRQKW2-HRY&modestbranding=1&rel=0"
          title="Ethiopia Travel"
          frameBorder="0"
          allow="autoplay"
        />
      </div>

      <div style={styles.overlay}></div>

      <div style={styles.page}>
        <h1 style={styles.title}>Book Your Ethiopian Adventure</h1>

        <div
          style={{
            ...styles.card,
            ...(hovered ? styles.cardHover : {}),
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <label style={styles.label}>Destination</label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            style={styles.input}
          >
            {Object.keys(prices).map((dest, i) => (
              <option key={i} value={dest}>
                {dest}
              </option>
            ))}
          </select>

          <label style={styles.label}>Travel Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Number of Travelers</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            style={styles.input}
          />

          <div style={styles.priceBox}>
            Total Price: <span>${totalPrice}</span>
          </div>

          <button style={styles.button} onClick={handleBooking}>
            Confirm Booking
          </button>
        </div>
      </div>

      <style>{`
        input::placeholder {
          color: rgba(0,0,0,0.4);
        }

        select {
          color: #222;
          font-weight: 500;
        }

        input:focus, select:focus {
          outline: none;
          box-shadow: 0 0 12px rgba(7,137,48,0.5);
          border: 1px solid #078930;
        }

        button:hover {
          transform: scale(1.05);
          box-shadow: 0 0 25px rgba(242,194,0,0.5),
                      0 0 35px rgba(7,137,48,0.4),
                      0 0 45px rgba(217,17,17,0.3);
        }
      `}</style>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  wrapper: {
    position: "relative",
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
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
    background: "rgba(0,0,0,0.22)",
    zIndex: -1,
  },

  page: {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  color: "white",
  textAlign: "center",

  /* ✅ FIX: safe spacing on mobile */
  padding: "15px",
  boxSizing: "border-box",
},

  title: {
    fontSize: "clamp(22px, 4vw, 36px)",
    fontWeight: "900",
    marginBottom: "25px",
    color: "#F2C200",
    textShadow: "0 0 10px rgba(0,0,0,0.5)",
  },

  card: {
  width: "clamp(260px, 90vw, 350px)",
  padding: "20px",
  borderRadius: "18px",
  background: "rgba(255,255,255,0.18)",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255,255,255,0.25)",
  boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
  transition: "0.4s ease",

  display: "flex",
  flexDirection: "column",
  alignItems: "center",

  /* ✅ FIX: prevents edge touching on small screens */
  margin: "0 12px",
  boxSizing: "border-box",
},

  cardHover: {
    boxShadow:
      "0 0 25px rgba(7,137,48,0.4), 0 0 35px rgba(242,194,0,0.3), 0 0 45px rgba(217,17,17,0.3)",
    transform: "translateY(-5px)",
  },

  label: {
    fontSize: "13px",
    marginBottom: "6px",
    width: "92%",
    textAlign: "left",
    display: "block",
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "rgba(255,255,255,0.95)",
    fontWeight: "500",
    textAlign: "center",
    boxSizing: "border-box",
  },

  priceBox: {
    marginTop: "10px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#8eff4d",
  },

  button: {
    width: "100%",
    marginTop: "20px",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(45deg,#078930,#F2C200,#D91113)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },

  /* ❌ CLOSE BUTTON STYLE */
  closeBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "none",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "bold",
    background: "rgba(255,255,255,0.2)",
    color: "white",
    backdropFilter: "blur(10px)",
    zIndex: 10,
  },
};

export default Dashboard;