// import { useState } from "react";

// const looks = [
//   { id: 1, image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80", label: "Beach Casual" },
//   { id: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", label: "Summer Breeze" },
//   { id: 3, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80", label: "Resort Wear" },
//   { id: 4, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80", label: "Coastal Chic" },
//   { id: 5, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80", label: "Street Style" },
//   { id: 6, image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80", label: "Smart Casual" },
//   { id: 7, image: "https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=600&q=80", label: "Evening Look" },
// ];

// const ShareIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
//     <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
//     <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
//   </svg>
// );

// const ArrowBtn = ({ direction, onClick, disabled }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     disabled={disabled}
//     style={{
//       width: 44, height: 44,
//       borderRadius: "50%",
//       border: "1.5px solid #111",
//       background: "#fff",
//       display: "flex", alignItems: "center", justifyContent: "center",
//       cursor: disabled ? "default" : "pointer",
//       opacity: disabled ? 0.25 : 1,
//       transition: "background 0.18s, color 0.18s, opacity 0.18s",
//       boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
//       flexShrink: 0,
//       color: "#111",
//     }}
//     onMouseEnter={(e) => {
//       if (!disabled) { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "#fff"; }
//     }}
//     onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#111"; }}
//   >
//     {direction === "left"
//       ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
//       : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
//     }
//   </button>
// );

// const VISIBLE = 4;

// const ShopTheLook = () => {
//   const [copied, setCopied]     = useState(null);
//   const [startIdx, setStartIdx] = useState(0);

//   const canPrev = startIdx > 0;
//   const canNext = startIdx + VISIBLE < looks.length;

//   const prev = () => { if (canPrev) setStartIdx((i) => i - 1); };
//   const next = () => { if (canNext) setStartIdx((i) => i + 1); };

//   const handleShare = (id) => { setCopied(id); setTimeout(() => setCopied(null), 1800); };

//   const visibleLooks = looks.slice(startIdx, startIdx + VISIBLE);

//   return (
//     <section style={{ fontFamily: "'Georgia', serif", padding: "48px 0 56px", background: "#fff" }}>
//       <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>

//         {/* Heading */}
//         <h2 style={{
//           fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 400,
//           letterSpacing: "-0.3px", color: "#111",
//           marginBottom: 28, fontFamily: "'Georgia', 'Times New Roman', serif",
//         }}>
//           Shop The Look
//         </h2>

//         {/* Carousel wrapper — arrows sit on left/right outside the grid */}
//         <div style={{ position: "relative" }}>

//           {/* LEFT arrow — vertically centered on grid, sticking out left */}
//           <div style={{
//             position: "absolute",
//             left: -26,
//             top: "50%",
//             transform: "translateY(-50%)",
//             zIndex: 10,
//           }}>
//             <ArrowBtn direction="left" onClick={prev} disabled={!canPrev} />
//           </div>

//           {/* RIGHT arrow — vertically centered on grid, sticking out right */}
//           <div style={{
//             position: "absolute",
//             right: -26,
//             top: "50%",
//             transform: "translateY(-50%)",
//             zIndex: 10,
//           }}>
//             <ArrowBtn direction="right" onClick={next} disabled={!canNext} />
//           </div>

//           {/* Grid */}
//           <div style={{ overflow: "hidden" }}>
//             <div style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(4, 1fr)",
//               gap: 16,
//             }}>
//               {visibleLooks.map((look) => (
//                 <div key={look.id} style={{
//                   position: "relative", overflow: "hidden",
//                   borderRadius: 2, cursor: "pointer",
//                   aspectRatio: "3 / 4", background: "#f0f0f0",
//                   animation: "stlFadeIn 0.32s ease",
//                 }}>
//                   <img
//                     src={look.image}
//                     alt={look.label}
//                     style={{
//                       width: "100%", height: "100%",
//                       objectFit: "cover", objectPosition: "top center",
//                       display: "block", transition: "transform 0.4s ease",
//                     }}
//                     onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//                     onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//                   />

//                   {/* Share button */}
//                   <button
//                     type="button"
//                     onClick={() => handleShare(look.id)}
//                     style={{
//                       position: "absolute", top: 12, right: 12,
//                       width: 38, height: 38,
//                       background: "#fff", border: "none", borderRadius: 8,
//                       display: "flex", alignItems: "center", justifyContent: "center",
//                       cursor: "pointer", boxShadow: "0 1px 6px rgba(0,0,0,0.12)",
//                       color: "#333", transition: "transform 0.15s ease, box-shadow 0.15s ease",
//                       zIndex: 2,
//                     }}
//                     onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.18)"; }}
//                     onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 1px 6px rgba(0,0,0,0.12)"; }}
//                     title="Share this look"
//                   >
//                     {copied === look.id
//                       ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
//                       : <ShareIcon />
//                     }
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Dot indicators */}
//         <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 20 }}>
//           {Array.from({ length: looks.length - VISIBLE + 1 }).map((_, i) => (
//             <button key={i} type="button" onClick={() => setStartIdx(i)} style={{
//               width: i === startIdx ? 20 : 7, height: 7,
//               borderRadius: 4,
//               background: i === startIdx ? "#111" : "#ccc",
//               border: "none", cursor: "pointer", padding: 0,
//               transition: "width 0.25s ease, background 0.25s ease",
//             }} />
//           ))}
//         </div>

//         {/* Explore All Looks */}
//         <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
//           <button
//             type="button"
//             style={{
//               background: "transparent", border: "1.5px solid #111", color: "#111",
//               fontSize: 12, fontWeight: 600, letterSpacing: "2px",
//               textTransform: "uppercase", padding: "14px 40px",
//               cursor: "pointer", fontFamily: "'Arial', sans-serif",
//               transition: "background 0.2s ease, color 0.2s ease",
//             }}
//             onMouseEnter={(e) => { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "#fff"; }}
//             onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#111"; }}
//           >
//             Explore All Looks
//           </button>
//         </div>
//       </div>

//       <style>{`
//         @keyframes stlFadeIn {
//           from { opacity: 0; transform: translateX(16px); }
//           to   { opacity: 1; transform: translateX(0); }
//         }
//         @media (max-width: 900px) {
//           .stl-grid { grid-template-columns: repeat(2, 1fr) !important; }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default ShopTheLook;


import { useState } from "react";

const looks = [
    { id: 1, image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80", label: "Beach Casual" },
    { id: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", label: "Summer Breeze" },
    { id: 3, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80", label: "Resort Wear" },
    { id: 4, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80", label: "Coastal Chic" },
    { id: 5, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80", label: "Street Style" },
    { id: 6, image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80", label: "Smart Casual" },
    { id: 7, image: "https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=600&q=80", label: "Evening Look" },
];

const ShareIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
);

const ArrowBtn = ({ direction, onClick, disabled }) => (
    <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        style={{
            width: 44, height: 44,
            borderRadius: "50%",
            border: "1.5px solid #111",
            background: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: disabled ? "default" : "pointer",
            opacity: disabled ? 0.25 : 1,
            transition: "background 0.18s, color 0.18s, opacity 0.18s",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            flexShrink: 0,
            color: "#111",
        }}
        onMouseEnter={(e) => {
            if (!disabled) { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "#fff"; }
        }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#111"; }}
    >
        {direction === "left"
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        }
    </button>
);

const VISIBLE = 4;

const ShopTheLook = () => {
    const [copied, setCopied] = useState(null);
    const [startIdx, setStartIdx] = useState(0);

    const canPrev = startIdx > 0;
    const canNext = startIdx + VISIBLE < looks.length;

    const prev = () => { if (canPrev) setStartIdx((i) => i - 1); };
    const next = () => { if (canNext) setStartIdx((i) => i + 1); };

    const handleShare = (id) => { setCopied(id); setTimeout(() => setCopied(null), 1800); };

    const visibleLooks = looks.slice(startIdx, startIdx + VISIBLE);

    return (
        <section style={{ fontFamily: "'Georgia', serif", padding: "48px 0 56px", background: "#fff" }}>
            <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>

                {/* Heading row — title left, arrows right */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
                    <h2 style={{
                        fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 400,
                        letterSpacing: "-0.3px", color: "#111", margin: 0,
                        fontFamily: "'Georgia', 'Times New Roman', serif",
                    }}>
                        Shop The Look
                    </h2>
                    <div style={{ display: "flex", gap: 10 }}>
                        <ArrowBtn direction="left" onClick={prev} disabled={!canPrev} />
                        <ArrowBtn direction="right" onClick={next} disabled={!canNext} />
                    </div>
                </div>

                {/* Carousel wrapper */}
                <div style={{ position: "relative" }}>

                    {/* Grid */}
                    <div style={{ overflow: "hidden" }}>
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(4, 1fr)",
                            gap: 16,
                        }}>
                            {visibleLooks.map((look) => (
                                <div key={look.id} style={{
                                    position: "relative", overflow: "hidden",
                                    borderRadius: 2, cursor: "pointer",
                                    aspectRatio: "3 / 4", background: "#f0f0f0",
                                    animation: "stlFadeIn 0.32s ease",
                                }}>
                                    <img
                                        src={look.image}
                                        alt={look.label}
                                        style={{
                                            width: "100%", height: "100%",
                                            objectFit: "cover", objectPosition: "top center",
                                            display: "block", transition: "transform 0.4s ease",
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                                    />

                                    {/* Share button */}
                                    <button
                                        type="button"
                                        onClick={() => handleShare(look.id)}
                                        style={{
                                            position: "absolute", top: 12, right: 12,
                                            width: 38, height: 38,
                                            background: "#fff", border: "none", borderRadius: 8,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            cursor: "pointer", boxShadow: "0 1px 6px rgba(0,0,0,0.12)",
                                            color: "#333", transition: "transform 0.15s ease, box-shadow 0.15s ease",
                                            zIndex: 2,
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.18)"; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 1px 6px rgba(0,0,0,0.12)"; }}
                                        title="Share this look"
                                    >
                                        {copied === look.id
                                            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                            : <ShareIcon />
                                        }
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Dot indicators */}
                <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 20 }}>
                    {Array.from({ length: looks.length - VISIBLE + 1 }).map((_, i) => (
                        <button key={i} type="button" onClick={() => setStartIdx(i)} style={{
                            width: i === startIdx ? 20 : 7, height: 7,
                            borderRadius: 4,
                            background: i === startIdx ? "#111" : "#ccc",
                            border: "none", cursor: "pointer", padding: 0,
                            transition: "width 0.25s ease, background 0.25s ease",
                        }} />
                    ))}
                </div>

                {/* Explore All Looks */}
                <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
                    <button
                        type="button"
                        style={{
                            background: "transparent", border: "1.5px solid #111", color: "#111",
                            fontSize: 12, fontWeight: 600, letterSpacing: "2px",
                            textTransform: "uppercase", padding: "14px 40px",
                            cursor: "pointer", fontFamily: "'Arial', sans-serif",
                            transition: "background 0.2s ease, color 0.2s ease",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#111"; }}
                    >
                        Explore All Looks
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes stlFadeIn {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @media (max-width: 900px) {
          .stl-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
        </section>
    );
};

export default ShopTheLook;