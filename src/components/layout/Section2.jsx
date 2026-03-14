export default function FurnishBanner() {
  return (
    <div style={{
      display: "flex",
      width: "100%",
      height: "240px",
      background: "#fff",
      overflow: "hidden",
    }}>

      {/* Image — 74% */}
      <div style={{ flex: "0 0 74%", overflow: "hidden" }}>
        <img
          src="https://img.freepik.com/free-vector/fashion-store-interior-with-counter-mannequins-hangers-showcase-with-dresses-shoes_107791-3001.jpg?semt=ais_rp_progressive&w=740&q=80"
          alt="Living room interior"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 40%",
            display: "block",
          }}
        />
      </div>

      {/* Text panel — 26% */}
      <div style={{
        flex: "0 0 26%",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 28px 0 30px",
      }}>
        {/* Light gray serif headline */}
        <p style={{
          fontFamily: "'Times New Roman', Times, serif",
          fontSize: "26px",
          fontWeight: 300,
          color: "#aaaaaa",
          lineHeight: 1.2,
          letterSpacing: "2px",
          textTransform: "uppercase",
          margin: "0 0 16px",
        }}>
          Your home,<br />with love
        </p>

        {/* Bold dark subheading */}
        <p style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "11.5px",
          fontWeight: 900,
          color: "#1a1a1a",
          letterSpacing: "3px",
          textTransform: "uppercase",
          margin: "0 0 12px",
        }}>
          Furnish in style
        </p>

        {/* CTA */}
        <a href="#" style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "10px",
          fontWeight: 400,
          color: "#555",
          letterSpacing: "3px",
          textTransform: "uppercase",
          textDecoration: "none",
        }}>
          + Explore
        </a>
      </div>

    </div>
  );
}