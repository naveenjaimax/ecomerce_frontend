const PromoBanner = ({
  title       = "Tees For  Mens",
  starts      = "199",
  leftImage   = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  rightImage  = "https://i.pinimg.com/1200x/1c/eb/c4/1cebc4a244f5664236b01c283c1c1c30.jpg",
  ctaLabel    = "Shop Now",
  onCtaClick  = () => {},
}) => (
  <>
    <style>{`
      .pb-section {
        background: #fff;
        font-family: Arial, sans-serif;
        overflow: hidden;
      }

      /* ── 3-column layout: image | center | image ── */
      .pb-wrap {
        display: grid;
        grid-template-columns: 1fr 1.1fr 1fr;
        min-height: 260px;
        max-height: 380px;
      }

      /* Left & right image panels */
      .pb-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
        display: block;
      }

      /* Centre content */
      .pb-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 18px;
        background: #fff;
        padding: 32px 24px;
        text-align: center;
      }

      .pb-title {
        margin: 0;
        font-size: clamp(22px, 3.5vw, 44px);
        font-weight: 900;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: #111;
        line-height: 1.1;
      }

      /* Yellow price badge */
      .pb-badge {
        background: #f5c518;
        padding: 14px 28px 16px;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        border-radius: 2px;
      }
      .pb-badge-starts {
        font-size: clamp(12px, 1.4vw, 16px);
        font-weight: 900;
        letter-spacing: 3px;
        text-transform: uppercase;
        color: #111;
        line-height: 1;
      }
      .pb-badge-price {
        font-size: clamp(28px, 5vw, 56px);
        font-weight: 900;
        color: #111;
        line-height: 1;
        letter-spacing: -1px;
      }
      .pb-badge-price sup {
        font-size: 55%;
        vertical-align: super;
        font-weight: 900;
      }

      /* Shop Now button */
      .pb-btn {
        display: inline-block;
        padding: 11px 32px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.5px;
        color: #fff;
        background: #ee7361;
        border: 2px solid #ee7361;
        border-radius: 2px;
        cursor: pointer;
        text-decoration: none;
        transition: background 0.2s, color 0.2s;
      }
      .pb-btn:hover {
        background: transparent;
        color: #ee7361;
      }

      /* ── Responsive ── */

      /* Tablet: stack images above/below, centre in middle */
      @media (max-width: 768px) {
        .pb-wrap {
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto auto;
          max-height: none;
          min-height: unset;
        }
        .pb-left  { grid-column: 1; grid-row: 1; height: 220px; }
        .pb-right { grid-column: 2; grid-row: 1; height: 220px; }
        .pb-center {
          grid-column: 1 / -1;
          grid-row: 2;
          padding: 28px 20px 32px;
        }
      }

      /* Mobile: single column */
      @media (max-width: 480px) {
        .pb-wrap {
          grid-template-columns: 1fr;
          grid-template-rows: auto auto auto;
        }
        .pb-left  { grid-column: 1; grid-row: 1; height: 200px; }
        .pb-right { grid-column: 1; grid-row: 3; height: 200px; }
        .pb-center {
          grid-column: 1;
          grid-row: 2;
          padding: 24px 16px 28px;
        }
        .pb-badge { padding: 12px 22px 14px; }
      }
    `}</style>

    <section className="pb-section">
      <div className="pb-wrap">

        {/* Left image */}
        <div className="pb-left" style={{ overflow: "hidden" }}>
          <img className="pb-img" src={leftImage} alt="promo left" />
        </div>

        {/* Centre text */}
        <div className="pb-center">
          <h2 className="pb-title">{title}</h2>

          <div className="pb-badge">
            <span className="pb-badge-starts">Starts</span>
            <span className="pb-badge-price"><sup>₹</sup>{starts}</span>
          </div>

          <button type="button" className="pb-btn" onClick={onCtaClick}>
            {ctaLabel}
          </button>
        </div>

        {/* Right image */}
        <div className="pb-right" style={{ overflow: "hidden" }}>
          <img className="pb-img" src={rightImage} alt="promo right" />
        </div>

      </div>
    </section>
  </>
);

export default PromoBanner;