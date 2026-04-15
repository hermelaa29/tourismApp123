import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Destination() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  // 🔍 Search state
  const [search, setSearch] = useState("");

  // ✅ Real authentication check using localStorage
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const destinations = [
    {
      name: "Lalibela",
      region: "Amhara",
      desc: "Famous for its rock-hewn monolithic churches carved in the 12th century.",
      color: "#078930",
      image:
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/c0/9a/f6/caption.jpg?w=500&h=400&s=1",
    },
    {
      name: "Simien Mountains",
      region: "Amhara",
      desc: "A UNESCO site home to gelada monkeys and dramatic mountain peaks.",
      color: "#F2C200",
      image:
        "https://www.awf.org/sites/default/files/media/images/A2PrintPreview-12.jpg",
    },
    {
      name: "Danakil Depression",
      region: "Afar",
      desc: "One of the hottest and lowest places on Earth with alien-like landscapes.",
      color: "#D91111",
      image:
        "https://www.walkinethiopia.com/media/k2/items/cache/19f9cefdfb07230a68581d617885a3af_XL.jpg",
    },
    {
      name: "Omo Valley",
      region: "Southern Nations",
      desc: "Known for its rich cultural diversity and traditional tribal heritage.",
      color: "#078930",
      image:
        "https://sycamoreethiopiatours.com/wp-content/uploads/2025/05/6-Days-Omo-valley-Tour-Sycamore-Ethiopia-Tours.jpg",
    },
    {
      name: "Axum",
      region: "Tigray",
      desc: "Ancient capital of the Aksumite empire, home to giant obelisks.",
      color: "#F2C200",
      image:
        "https://cdn.britannica.com/23/93423-050-107B2836/obelisk-kingdom-Aksum-Ethiopian-name-city.jpg",
    },
    {
      name: "Harar Jugol",
      region: "Harari",
      desc: "Historic walled city known for its hyena feeding tradition.",
      color: "#D91111",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1cXfstYMzMr7AZEqY-yRPY4na-mMlA2s8Vg&s",
    },
    {
      name: "Blue Nile Falls",
      region: "Amhara",
      desc: "One of Ethiopia’s most iconic waterfalls, locally known as Tis Issat.",
      color: "#078930",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdKGvH2Io66dKGMecRBkoSY8YZPdvgSilxGA&s",
    },
    {
      name: "Bale Mountains",
      region: "Oromia",
      desc: "Home to the Ethiopian wolf and stunning highland scenery.",
      color: "#F2C200",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNBkNGLvci3z5c0MOgAmWX8NmhjpjYQzigEw&s",
    },
    {
      name: "Lake Tana Monasteries",
      region: "Amhara",
      desc: "Ancient island monasteries filled with manuscripts and paintings.",
      color: "#D91111",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdKGvH2Io66dKGMecRBkoSY8YZPdvgSilxGA&s",
    },
    {
      name: "Sof Omar Cave",
      region: "Oromia",
      desc: "One of Africa's largest limestone cave systems.",
      color: "#078930",
      image:
        "https://geoparks.africa/wp-content/uploads/2024/08/cave-of-omar.jpg",
    },
    {
      name: "Konso Cultural Landscape",
      region: "SNNPR",
      desc: "Terraced agricultural landscape and unique cultural heritage.",
      color: "#F2C200",
      image:
        "https://visitethiopia.et/uploads/0000/57/2025/01/08/mv-ll-230610-000131.jpg",
    },
    {
      name: "Awash National Park",
      region: "Afar",
      desc: "Known for wildlife, hot springs, and dramatic Awash River canyon.",
      color: "#D91111",
      image:
        "https://hulunem.com/wp-content/uploads/2025/05/Awash-National-Park_1.webp",
    },
  ];

  // 🔍 Filter destinations by name
  const filteredDestinations = destinations.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Explore Ethiopia</h1>

      {/* TOP CONTROLS WRAPPER (ONLY GAP FIXED) */}
      <div style={{ marginBottom: "25px" }}>
        
        {/* 🔙 BACK TO HOME BUTTON */}
        <button
          onClick={() => navigate("/")}
          style={{
            marginBottom: "15px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#078930",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ⬅ Back to Home
        </button>

        {/* 🔍 SEARCH BAR */}
        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px 18px",
            width: "80%",
            maxWidth: "400px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "15px",
          }}
        />

      </div>

      <div style={styles.grid}>
        {filteredDestinations.map((d, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              ...styles.card,
              border: `1px solid ${d.color}55`,
              boxShadow:
                hovered === i
                  ? `0 0 25px ${d.color}55`
                  : "0 10px 25px rgba(0,0,0,0.1)",
              transform:
                hovered === i
                  ? "translateY(-10px) scale(1.03)"
                  : "translateY(0)",
            }}
          >
            <div style={styles.imageWrapper}>
              <img src={d.image} alt={d.name} style={styles.image} />
              <div style={{ ...styles.overlay, background: `${d.color}33` }} />
            </div>

            <div style={styles.blurredBox}>
              <h2 style={{ ...styles.name, color: d.color }}>{d.name}</h2>
              <p style={styles.region}>📍 {d.region}</p>
              <p style={styles.desc}>{d.desc}</p>
            </div>

            <button
              style={{ ...styles.button, background: d.color }}
              onClick={() => {
                if (!isLoggedIn) navigate("/login");
                else navigate("/dashboard");
              }}
            >
              View & Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "100px 20px",
    background: "linear-gradient(135deg, #f7f9fc, #ffe6f0)",
    minHeight: "100vh",
    textAlign: "center",
  },

  title: {
    fontSize: "36px",
    fontWeight: "900",
    marginBottom: "30px",
    color: "#078930",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  },

  card: {
    width: "280px",
    borderRadius: "18px",
    overflow: "hidden",
    background: "rgba(255,255,255,0.6)",
    backdropFilter: "blur(12px)",
    textAlign: "left",
    transition: "all 0.3s ease",
  },

  imageWrapper: {
    position: "relative",
    height: "220px",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },

  blurredBox: {
    backdropFilter: "blur(8px)",
    background: "rgba(255,255,255,0.55)",
    padding: "10px 15px",
    borderTop: "1px solid rgba(255,255,255,0.3)",
  },

  name: {
    fontSize: "18px",
    fontWeight: "800",
    marginBottom: "5px",
  },

  region: {
    fontSize: "13px",
    color: "#555",
  },

  desc: {
    fontSize: "13px",
    color: "#333",
    marginTop: "10px",
    lineHeight: "1.5",
  },

  button: {
    margin: "15px",
    padding: "10px",
    width: "calc(100% - 30px)",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Destination;