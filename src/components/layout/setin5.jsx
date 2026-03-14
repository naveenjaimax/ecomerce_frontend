const cards = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    title: "Voyage Edit",
    subtitle: "Escape into effortless style",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    title: "Refined Textured Edit",
    subtitle: "Tailored lines meet artful expression",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    title: "Move & Play",
    subtitle: "Bright comfort crafted for little explorers",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
    title: "New Launch – Truly SMA",
    subtitle: "Rustic modernism & effortless styles",
  },
];

const EditorialGrid = () => {
  return (
    <>
      <style>{`
        .eg-section {
          font-family: Arial, sans-serif;
          background: #fff;
          padding: 40px 24px 56px;
        }
        .eg-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          max-width: 900px;
          margin: 0 auto;
        }
        .eg-card {
          position: relative;
          border-radius: 4px;
          overflow: visible;
          cursor: pointer;
        }
        /* Image container — takes top ~65% of card height */
        .eg-img-wrap {
          position: relative;
          width: 100%;
          padding-top: 75%;        /* aspect ratio of image area */
          border-radius: 4px;
          overflow: hidden;
          background: #f5f5f5;
        }
        .eg-img-wrap img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          transition: transform 0.4s ease;
        }
        .eg-card:hover .eg-img-wrap img {
          transform: scale(1.04);
        }
        /* White info box — overlaps bottom of image */
        .eg-info {
          position: relative;
          margin: -48px 12px 0;   /* negative margin pulls it UP over image */
          background: #fff;
          border-radius: 4px;
          padding: 14px 16px 16px;
          box-shadow: 0 1px 6px rgba(0,0,0,0.08);
          z-index: 2;
        }
        .eg-info h3 {
          margin: 0 0 4px;
          font-size: 15px;
          font-weight: 600;
          color: #111;
          letter-spacing: -0.1px;
          line-height: 1.3;
        }
        .eg-info p {
          margin: 0 0 10px;
          font-size: 12px;
          color: #666;
          line-height: 1.4;
        }
        .eg-shop {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #111;
          text-decoration: none;
          border-bottom: 1.5px solid #111;
          padding-bottom: 1px;
          transition: opacity 0.15s;
        }
        .eg-shop:hover { opacity: 0.55; }

        /* Responsive */
        @media (max-width: 600px) {
          .eg-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .eg-info {
            margin: -44px 10px 0;
          }
        }
      `}</style>

      <section className="eg-section">
        <div className="eg-grid">
          {cards.map((card) => (
            <div className="eg-card" key={card.id}>
              {/* Image */}
              <div className="eg-img-wrap">
                <img src={card.image} alt={card.title} />
              </div>

              {/* White info card overlapping bottom of image */}
              <div className="eg-info">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
                <a href="#" className="eg-shop">Shop Now</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default EditorialGrid;