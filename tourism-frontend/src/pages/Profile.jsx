import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await fetch("http://localhost:5000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!userRes.ok) throw new Error("User fetch failed");

        const userData = await userRes.json();
        setUser(userData);

        const bookingRes = await fetch("http://localhost:5000/api/bookings/", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (bookingRes.ok) {
          const bookingData = await bookingRes.json();
          setBookings(bookingData);
        } else {
          setBookings([]);
        }
      } catch (err) {
        console.log(err);
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token, navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  if (loading) {
    return (
      <div style={styles.center}>
        <h2>Loading profile...</h2>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      {/* BACK BUTTON (ONLY PART MODIFIED LOGICALLY IS STYLE POSITION RESPONSIVENESS) */}
      <button style={styles.homeBtn} onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <div style={styles.container}>
        {/* USER CARD */}
        <div style={styles.card}>
          <div style={styles.avatar}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{user?.name}</h2>
          <p>{user?.email}</p>

          {user?.isAdmin && <span style={styles.adminBadge}>Admin</span>}

          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>

        {/* BOOKINGS */}
        <div style={styles.section}>
          <h2 style={{ color: "#fff" }}>Your Bookings</h2>

          {bookings.length === 0 ? (
            <p style={{ color: "#fff" }}>No bookings yet.</p>
          ) : (
            bookings.map((b) => (
              <div key={b._id} style={styles.bookingCard}>
                <h3>{b.destination}</h3>
                <p>Date: {new Date(b.date).toDateString()}</p>
                <p>Guests: {b.guests}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  wrapper: {
    minHeight: "100vh",
    width: "100%",
    backgroundImage:
      "url('https://media.istockphoto.com/id/672077498/photo/panorama-of-semien-mountains-and-valley-around-lalibela-ethiopia.jpg?s=612x612&w=0&k=20&c=PTlFhzDQZ0K8gPEOc-kqBlQ_MWn-jRgNCP8qTMCDKew=')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    paddingTop: "90px",
    paddingBottom: "40px",
    position: "relative",
  },

  container: {
    display: "flex",
    gap: "30px",
    justifyContent: "center",
    alignItems: "flex-start",
    flexWrap: "wrap",
    padding: "20px",
  },

  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "280px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    color: "#fff",
  },

  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    margin: "0 auto 10px",
    background: "linear-gradient(90deg,#078930,#F2C200,#D91113)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
    fontWeight: "bold",
    color: "#fff",
  },

  adminBadge: {
    display: "inline-block",
    marginTop: "10px",
    padding: "5px 10px",
    background: "#D91113",
    color: "#fff",
    borderRadius: "6px",
    fontSize: "12px",
  },

  logoutBtn: {
    marginTop: "15px",
    padding: "8px 12px",
    background: "transparent",
    border: "2px solid red",
    color: "red",
    borderRadius: "6px",
    cursor: "pointer",
  },

  section: {
    flex: 1,
    minWidth: "300px",
    maxWidth: "600px",
  },

  bookingCard: {
    background: "rgba(255,255,255,0.9)",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
  },

  /* ✅ ONLY IMPROVED RESPONSIVE BUTTON POSITION */
  homeBtn: {
    position: "fixed",
    top: "90px",
    left: "20px",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#078930",
    color: "white",
    fontWeight: "bold",
    zIndex: 1000,

    /* RESPONSIVE FIX */
    maxWidth: "90vw",
  },

  /* OPTIONAL RESPONSIVE SAFETY */
  "@media (max-width: 600px)": {
    homeBtn: {
      top: "80px",
      left: "10px",
      fontSize: "12px",
      padding: "8px 10px",
    },
  },
};

export default Profile;