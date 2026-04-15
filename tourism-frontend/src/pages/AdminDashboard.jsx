import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // 🚨 redirect if not logged in
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  // FETCH ADMIN INFO (same as profile logic)
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to load admin data");

        const data = await res.json();
        setAdmin(data);
      } catch (err) {
        console.log(err);
        setAdmin(null);
      }
    };

    if (token) fetchAdmin();
  }, [token]);

  // FETCH ALL BOOKINGS
  useEffect(() => {
    const fetchAllBookings = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "http://localhost:5000/api/bookings/admin/all",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          const msg = await res.json();
          throw new Error(msg.message || "Failed to fetch bookings");
        }

        const data = await res.json();
        setBookings(data);
      } catch (err) {
        console.log(err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchAllBookings();
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  if (loading) {
    return (
      <div style={styles.center}>
        <h2>Loading admin dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.center}>
        <h2 style={{ color: "red" }}>{error}</h2>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      {/* BACK BUTTON */}
      <button style={styles.homeBtn} onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <div style={styles.container}>
        {/* ADMIN CARD (same UI as profile page) */}
        <div style={styles.card}>
          <div style={styles.avatar}>
            {admin?.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{admin?.name}</h2>
          <p>{admin?.email}</p>

          <span style={styles.adminBadge}>Admin</span>

          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>

        {/* BOOKINGS SECTION */}
        <div style={styles.section}>
          <h2 style={{ color: "#fff" }}>All Users Bookings</h2>

          {bookings.length === 0 ? (
            <p style={{ color: "#fff" }}>No bookings yet.</p>
          ) : (
            bookings.map((b) => (
              <div key={b._id} style={styles.bookingCard}>
                <h3>{b.destination}</h3>
                <p>
                  <b>User:</b> {b.user?.name}
                </p>
                <p>
                  <b>Email:</b> {b.user?.email}
                </p>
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
      "url('https://visitethiopia.et/themes/mytravel/ass/img2/photo_54_2025-07-06_11-31-25.jpg')",

    /* ⭐ IMAGE FITS PERFECTLY WITHOUT ZOOM */
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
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

  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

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
  },
};

export default AdminDashboard;