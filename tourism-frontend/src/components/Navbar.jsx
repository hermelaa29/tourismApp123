import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 1212);
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  // Extract admin info from token
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;
  const isAdmin = user?.isAdmin;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1212);
      if (window.innerWidth >= 1212) setMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const goProfile = () => {
    if (!token) {
      navigate("/login");
      return;
    }
    if (isAdmin) {
      navigate("/admin");
    } else {
      navigate("/profile");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setMenuOpen(false);
    navigate("/");
  };

  const styles = {
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px 20px",
      background: "rgba(0,0,0,0.4)",
      backdropFilter: "blur(12px)",
      zIndex: 9999,
      boxSizing: "border-box",
    },

    logo: {
      fontSize: "20px",
      fontWeight: "800",
      color: "#fff",
      cursor: "pointer",
    },

    logoSpan: {
      background: "linear-gradient(90deg,#078930,#F2C200,#D91111)",
      WebkitBackgroundClip: "text",
      color: "transparent",
    },

    links: {
      display: "flex",
      gap: "16px",
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },

    link: {
      color: "#fff",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "14px",
      whiteSpace: "nowrap",
      textTransform: "capitalize",
      transition: "0.3s",
    },

    right: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },

    btnLogin: {
      padding: "7px 10px",
      border: "2px solid #F2C200",
      background: "transparent",
      color: "#F2C200",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "13px",
    },

    btnSignup: {
      padding: "7px 10px",
      background: "#078930",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "13px",
    },

    profile: {
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      background: "linear-gradient(90deg,#078930,#F2C200,#D91111)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
    },

    logoutBtn: {
      padding: "7px 10px",
      border: "2px solid #D91111",
      background: "transparent",
      color: "#D91111",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "13px",
    },

    hamburger: {
      display: "flex",
      flexDirection: "column",
      gap: "5px",
      cursor: "pointer",
    },

    bar: {
      width: "25px",
      height: "3px",
      background: "#fff",
      borderRadius: "2px",
    },

    overlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      zIndex: 9998,
    },

    mobileMenu: {
      position: "fixed",
      top: 0,
      right: 0,
      width: "75%",
      maxWidth: "320px",
      height: "100vh",
      background: "#111",
      padding: "80px 20px",
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      zIndex: 9999,
      transform: menuOpen ? "translateX(0)" : "translateX(100%)",
      transition: "0.3s ease",
    },

    mobileLink: {
      color: "#fff",
      fontSize: "18px",
      fontWeight: "600",
      cursor: "pointer",
      textTransform: "capitalize",
    },

    closeBtn: {
      position: "absolute",
      top: 20,
      right: 20,
      fontSize: "28px",
      color: "#fff",
      cursor: "pointer",
    },

    mobileAuthBtn: {
      padding: "10px",
      borderRadius: "6px",
      fontWeight: "bold",
      cursor: "pointer",
      border: "none",
    },

    mobileLogin: {
      background: "transparent",
      border: "2px solid #F2C200",
      color: "#F2C200",
    },

    mobileSignup: {
      background: "#078930",
      color: "#fff",
    },
  };

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          Navigate <span style={styles.logoSpan}>Ethiopia</span>
        </div>

        {!isMobile && (
          <div style={styles.links}>
            {[
              "about",
              "destinations",
              "how-it-works",
              "testimonials",
              "packages",
              "cta",
              "newsletter",
            ].map((id) => (
              <span
                key={id}
                style={{
                  ...styles.link,
                  ...(id === "cta" ? { textTransform: "uppercase" } : {}),
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "#F2C200";
                  e.target.style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "#fff";
                  e.target.style.transform = "scale(1)";
                }}
                onClick={() => scrollToSection(id)}
              >
                {id.replace("-", " ")}
              </span>
            ))}
          </div>
        )}

        <div style={styles.right}>
          {!isLoggedIn ? (
            <>
              {!isMobile && (
                <>
                  <button
                    style={styles.btnLogin}
                    onClick={() => navigate("/login")}
                  >
                    Login
                  </button>

                  <button
                    style={styles.btnSignup}
                    onClick={() => navigate("/signup")}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <div style={styles.profile} onClick={goProfile}>
                U
              </div>

              {!isMobile && (
                <button style={styles.logoutBtn} onClick={logout}>
                  Logout
                </button>
              )}
            </>
          )}

          {isMobile && (
            <div style={styles.hamburger} onClick={() => setMenuOpen(true)}>
              <div style={styles.bar}></div>
              <div style={styles.bar}></div>
              <div style={styles.bar}></div>
            </div>
          )}
        </div>
      </nav>

      {menuOpen && (
        <div style={styles.overlay} onClick={() => setMenuOpen(false)} />
      )}

      <div style={styles.mobileMenu}>
        <div style={styles.closeBtn} onClick={() => setMenuOpen(false)}>
          ✕
        </div>

        {[
          "about",
          "destinations",
          "how-it-works",
          "testimonials",
          "packages",
          "cta",
          "newsletter",
        ].map((id) => (
          <span
            key={id}
            style={{
              ...styles.mobileLink,
              ...(id === "cta" ? { textTransform: "uppercase" } : {}),
            }}
            onClick={() => scrollToSection(id)}
          >
            {id.replace("-", " ")}
          </span>
        ))}

        {!isLoggedIn ? (
          <>
            <button
              style={{ ...styles.mobileAuthBtn, ...styles.mobileLogin }}
              onClick={() => navigate("/login")}
            >
              Login
            </button>

            <button
              style={{ ...styles.mobileAuthBtn, ...styles.mobileSignup }}
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </>
        ) : (
          <>
            <span style={styles.mobileLink} onClick={goProfile}>
              Profile
            </span>

            <span style={styles.mobileLink} onClick={logout}>
              Logout
            </span>
          </>
        )}
      </div>
    </>
  );
}

export default Navbar;