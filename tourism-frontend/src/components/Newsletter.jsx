import React, { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Stay Updated ✈️</h2>

        <p style={styles.text}>
          Get the latest travel deals, destination tips, and Ethiopia tourism updates directly in your inbox.
        </p>

        {!subscribed ? (
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>
              Subscribe
            </button>
          </form>
        ) : (
          <div style={styles.successBox}>
            🎉 Thank you for subscribing!
          </div>
        )}

        {/* Ethiopian accent line */}
        <div style={styles.accentBar}></div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "90px 20px",
    background: "#ffffff",
    textAlign: "center",
  },

  container: {
    maxWidth: "700px",
    margin: "0 auto",
  },

  title: {
    fontSize: "34px",
    fontWeight: "900",
    marginBottom: "15px",
    color: "#078930", // green
  },

  text: {
    fontSize: "15px",
    color: "#555",
    marginBottom: "30px",
    lineHeight: "1.6",
  },

  form: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
  },

  input: {
    padding: "12px 15px",
    width: "250px",
    borderRadius: "8px",
    border: "2px solid #ddd",
    outline: "none",
    transition: "0.3s ease",
  },

  button: {
    padding: "12px 20px",
    background: "#F2C200", // yellow
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s ease",
  },

  successBox: {
    padding: "15px",
    background: "#e6fff0",
    borderRadius: "10px",
    color: "#078930",
    fontWeight: "bold",
  },

  accentBar: {
    marginTop: "40px",
    height: "4px",
    width: "120px",
    marginLeft: "auto",
    marginRight: "auto",
    background:
      "linear-gradient(90deg, #078930, #F2C200, #D91111)",
    borderRadius: "10px",
  },
};

export default Newsletter;