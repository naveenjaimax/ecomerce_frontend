// // import { Link } from "react-router-dom";
// // import image from "../../assets/banners/summer-2026.png";
// // import banner1 from "../../assets/banners/bannerImage-1.png";
// // import banner2 from "../../assets/banners/bannerImage-2.jpeg";
// // import banner3 from "../../assets/banners/bannerImage-3.jpeg";
// // import { useEffect, useState } from "react";

// // export const banners = [
// //   {
// //     id: 1,
// //     image: banner1,
// //     title: "Summer Collection 2026",
// //     subtitle: "Fresh styles for men, women & kids",
// //     tag: "summer",
// //     positionX: "center",
// //     positionY: "center",
// //      color: "text-textPrimary"
// //   },
// //   {
// //     id: 2,
// //     image: banner2,
// //     title: "Autumn Essentials",
// //     subtitle: "Warm styles for the upcoming season",
// //     tag: "autumn",
// //     positionX: "center",
// //     positionY: "center",
// //      color: "text-textPrimary"
// //   },
// //   {
// //     id: 3,
// //     image: banner3,
// //     title: "Denim Collection",
// //     subtitle: "Best selling denim jackets & jeans",
// //     tag: "best-seller",
// //     positionX: "right",
// //     positionY: "top",
// //     color: "text-borderMedium"
// //   },
// // ];

// // const HeroBanner = () => {
// //   const [index, setIndex] = useState(0);

// //   const nextSlide = () => {
// //     setIndex((prev) => (prev + 1) % banners.length);
// //   };

// //   useEffect(() => {
// //     const interval = setInterval(nextSlide, 5000);
// //     return () => clearInterval(interval);
// //   }, []);

// //   const banner = banners[index];

// //   return (
// //     <section className="w-full">
// //       <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden">

// //         {/* IMAGE */}
// //         <img
// //           src={banner.image}
// //           alt={banner.title}
// //           className="w-full h-full object-cover transition duration-700"
// //         />

// //         {/* CONTENT */}
// //         <div
// //   className={`
// //     absolute inset-0 flex
// //     ${
// //       banner.positionY === "center"
// //         ? "items-center"
// //         : "items-start pt-16"
// //     }
// //     ${
// //       banner.positionX === "center"
// //         ? "justify-center"
// //         : banner.positionX === "right"
// //         ? "justify-end"
// //         : "justify-start"
// //     }
// //   `}
// // >
// //   <div className="max-w-[500px] px-6 text-center md:text-left">

// //     <h1 className="text-3xl lg:text-6xl md:text-5xl text-primary mb-4 text-center" style={{fontFamily: "var(--font-stylish)"}}>
// //       {banner.title}
// //     </h1>

// //     <p className={`${banner.color} text-center font-semibold mb-6`}>
// //   {banner.subtitle}
// // </p>

// //     <div className="flex justify-center">

// //     <Link
// //       to={`/products?tag=${banner.tag}`}
// //       className="inline-block bg-primary hover:bg-primaryHover text-bgMain px-4 py-2 rounded-md font-medium transition"
// //     >
// //       Shop Now
// //     </Link>
// //     </div>

// //   </div>
// // </div>

// //         {/* DOT INDICATORS */}
// //         <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
// //           {banners.map((_, i) => (
// //             <button
// //               key={i}
// //               onClick={() => setIndex(i)}
// //               className={`w-3 h-3 rounded-full ${
// //                 index === i ? "bg-white" : "bg-white/40"
// //               }`}
// //             />
// //           ))}
// //         </div>

// //       </div>
// //     </section>
// //   );
// // };

// // export default HeroBanner;

// import { Link } from "react-router-dom";

// const HeroBanner = () => {
//   return (
//     <section className="w-full">
//       <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden">

//         {/* STATIC IMAGE */}
//         <img
//           src="https://intunefashion.com/cdn/shop/files/Main_carousel_app.jpg?v=1741245065"
//           alt="Hero Banner"
//           className="w-full h-full object-cover"
//         />

//       </div>
//     </section>
//   );
// };

// export default HeroBanner;

import { Link } from "react-router-dom";
import { useEffect } from "react";
import bannerImg from "../../assets/banners/bannerImage-1.png";

const HeroBanner = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:wght@300;400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <>
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-img-wrap { animation: slideInLeft 0.9s cubic-bezier(.22,1,.36,1) both; }
        .hero-brand    { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.2s both; }
        .hero-tag      { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.35s both; }
        .hero-copy     { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.5s both; }
        .hero-price    { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.65s both; }
        .hero-cta-btn  { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.8s both; }

        .price-badge { transition: transform 0.2s ease; }
        .price-badge:hover { transform: scale(1.03); }

        .shop-btn {
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease;
        }
        .shop-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #ef8f65;
          transform: translateX(-101%);
          transition: transform 0.35s cubic-bezier(.22,1,.36,1);
          z-index: 0;
        }
        .shop-btn:hover::after { transform: translateX(0); }
        .shop-btn:hover { color: #fff !important; }
        .shop-btn span { position: relative; z-index: 1; }

        .divider-line {
          width: 2px;
          height: clamp(32px, 4vw, 52px);
          background: linear-gradient(to bottom, transparent, #ef8f65, transparent);
        }
      `}</style>

      <section className="w-full overflow-hidden">
        <div
          className="flex w-full"
          style={{ height: "clamp(300px, 48vw, 520px)", backgroundColor: "#f5f2ee" }}
        >

          {/* ── LEFT 62% — Full bleed photo ── */}
          <div className="w-[62%] h-full overflow-hidden hero-img-wrap" style={{ position: "relative" }}>
            <img
              src={bannerImg}
              alt="Vedhastras New Collection"
              className="w-full h-full object-cover object-center"
              style={{ display: "block" }}
            />
            {/* Subtle warm gradient fade into right */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to right, transparent 70%, #f5f2ee 100%)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* ── RIGHT 38% — Content ── */}
          <div
            className="w-[38%] h-full flex flex-col items-start justify-center"
            style={{ padding: "clamp(16px, 3vw, 48px) clamp(20px, 4vw, 60px) clamp(16px, 3vw, 48px) clamp(12px, 2vw, 32px)", backgroundColor: "#f5f2ee", gap: "clamp(8px, 1.4vw, 18px)" }}
          >

            {/* Season pill */}
            <div className="hero-tag flex items-center gap-2">
              <div style={{ width: 28, height: 2, backgroundColor: "#ef8f65" }} />
              <span style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "clamp(9px, 0.85vw, 12px)",
                fontWeight: 500,
                letterSpacing: "0.22em",
                color: "#ef8f65",
                textTransform: "uppercase",
              }}>
                Summer 2026
              </span>
            </div>

            {/* Brand name */}
            <h1
              className="hero-brand m-0 leading-none"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 5.2vw, 68px)",
                fontWeight: 900,
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
                lineHeight: 0.95,
              }}
            >
              Vedhas<span style={{ color: "#ef8f65", fontStyle: "italic" }}>tras</span>
            </h1>

            {/* Tagline */}
            <div className="hero-copy flex flex-col" style={{ gap: 0 }}>
              <p
                className="m-0 uppercase leading-tight"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(14px, 2.4vw, 32px)",
                  fontWeight: 800,
                  color: "#2e2e2e",
                  letterSpacing: "0.06em",
                  lineHeight: 1.05,
                }}
              >
                New Collection
              </p>
              <p
                className="m-0 uppercase"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(11px, 1.6vw, 20px)",
                  fontWeight: 400,
                  color: "#888",
                  letterSpacing: "0.12em",
                }}
              >
                Starting at
              </p>
            </div>

            {/* Price badge */}
            <div
              className="hero-price price-badge flex items-baseline"
              style={{
                backgroundColor: "#ef8f65",
                padding: "clamp(4px, 0.6vw, 10px) clamp(12px, 2vw, 28px)",
                display: "inline-flex",
                gap: 2,
              }}
            >
              <span style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(26px, 5vw, 64px)",
                fontWeight: 800,
                color: "#fff",
                lineHeight: 1,
                letterSpacing: "-0.01em",
              }}>
                ₹199
              </span>
              <span style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "clamp(10px, 1vw, 14px)",
                fontWeight: 600,
                color: "rgba(255,255,255,0.85)",
                alignSelf: "flex-start",
                marginTop: "clamp(2px, 0.4vw, 6px)",
              }}>
                *
              </span>
            </div>

            {/* CTA */}
            <Link
              to="/products"
              className="hero-cta-btn shop-btn no-underline"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(10px, 1vw, 13px)",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#1a1a1a",
                border: "1.5px solid #1a1a1a",
                padding: "clamp(6px, 0.7vw, 10px) clamp(16px, 2.2vw, 30px)",
                display: "inline-block",
                marginTop: "clamp(2px, 0.4vw, 6px)",
              }}
            >
              <span>Shop the Collection</span>
            </Link>

          </div>
        </div>
      </section>
    </>
  );
};

export default HeroBanner;