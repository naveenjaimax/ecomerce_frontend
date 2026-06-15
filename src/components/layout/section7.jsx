import { useState } from "react";

const looks = [
  { id: 1, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80", alt: "Look 1" },
  { id: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80", alt: "Look 2" },
  { id: 3, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&q=80", alt: "Look 3" },
  { id: 4, image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=500&q=80", alt: "Look 4" },
  { id: 5, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80", alt: "Look 5" },
  { id: 6, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80", alt: "Look 6" },
  { id: 7, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80", alt: "Look 7" },
];

// 5-card fan config for md+ screens
const POSITIONS_5 = [
  { widthPct: 13, heightPx: 260, z: 10, opacity: 0.75 },
  { widthPct: 18, heightPx: 370, z: 20, opacity: 0.88 },
  { widthPct: 26, heightPx: 440, z: 30, opacity: 1 },
  { widthPct: 18, heightPx: 370, z: 20, opacity: 0.88 },
  { widthPct: 13, heightPx: 260, z: 10, opacity: 0.75 },
];

// 3-card fan config for sm screens
const POSITIONS_3 = [
  { widthPct: 26, heightPx: 290, z: 10, opacity: 0.80 },
  { widthPct: 40, heightPx: 380, z: 30, opacity: 1 },
  { widthPct: 26, heightPx: 290, z: 10, opacity: 0.80 },
];

// 1-card config for xs/mobile
const POSITIONS_1 = [
  { widthPct: 78, heightPx: 400, z: 30, opacity: 1 },
];

const CuratedLooks = () => {
  const [center, setCenter] = useState(2);

  const prev = () => setCenter((c) => (c - 1 + looks.length) % looks.length);
  const next = () => setCenter((c) => (c + 1) % looks.length);

  // offsets for each config
  const offsets5 = [-2, -1, 0, 1, 2];
  const offsets3 = [-1, 0, 1];
  const offsets1 = [0];

  const getVisible = (offsets) =>
    offsets.map((o) => (center + o + looks.length) % looks.length);

  const visible5 = getVisible(offsets5);
  const visible3 = getVisible(offsets3);
  const visible1 = getVisible(offsets1);

  const ShopBtn = () => (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
      <button className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm
        text-gray-800 text-[10px] font-semibold px-3 py-1.5 rounded-full shadow
        hover:bg-white transition-colors whitespace-nowrap">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        Shop All
      </button>
    </div>
  );

  const ArrowLeft = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute left-1 sm:left-2 z-40 w-8 h-8 sm:w-9 sm:h-9 rounded-full
        bg-white shadow-md flex items-center justify-center
        hover:bg-gray-100 transition-colors shrink-0"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>
  );

  const ArrowRight = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-1 sm:right-2 z-40 w-8 h-8 sm:w-9 sm:h-9 rounded-full
        bg-white shadow-md flex items-center justify-center
        hover:bg-gray-100 transition-colors shrink-0"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  );

  return (
    <section className="bg-[#f5f3f0] py-8 sm:py-10 px-2 sm:px-4 overflow-hidden">

      {/* Title */}
      <h2 className="text-center text-xs sm:text-sm font-medium tracking-widest text-gray-700 mb-6 sm:mb-8 uppercase">
        Curated Looks For You
      </h2>

      {/* ── MOBILE: 1 card ── (< 640px) */}
      <div className="relative flex items-center justify-center sm:hidden" style={{ minHeight: 440 }}>
        <ArrowLeft onClick={prev} />
        <div className="flex items-end justify-center gap-2 w-full px-10" style={{ minHeight: 420 }}>
          {visible1.map((lookIdx, posIdx) => {
            const pos = POSITIONS_1[posIdx];
            return (
              <div
                key={lookIdx}
                className="relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-500 ease-in-out"
                style={{ width: `${pos.widthPct}%`, height: pos.heightPx, zIndex: pos.z, opacity: pos.opacity }}
              >
                <img src={looks[lookIdx].image} alt={looks[lookIdx].alt}
                  className="w-full h-full object-cover object-top" />
                <ShopBtn />
              </div>
            );
          })}
        </div>
        <ArrowRight onClick={next} />
      </div>

      {/* ── SMALL TABLET: 3 cards ── (640px – 767px) */}
      <div className="relative hidden sm:flex md:hidden items-center justify-center" style={{ minHeight: 420 }}>
        <ArrowLeft onClick={prev} />
        <div className="flex items-end justify-center gap-2 w-full px-10" style={{ minHeight: 400 }}>
          {visible3.map((lookIdx, posIdx) => {
            const pos = POSITIONS_3[posIdx];
            return (
              <div
                key={lookIdx}
                className="relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-500 ease-in-out"
                style={{ width: `${pos.widthPct}%`, height: pos.heightPx, zIndex: pos.z, opacity: pos.opacity }}
              >
                <img src={looks[lookIdx].image} alt={looks[lookIdx].alt}
                  className="w-full h-full object-cover object-top" />
                <ShopBtn />
              </div>
            );
          })}
        </div>
        <ArrowRight onClick={next} />
      </div>

      {/* ── DESKTOP: 5 cards ── (768px+) */}
      <div className="relative hidden md:flex items-center justify-center" style={{ minHeight: 480 }}>
        <ArrowLeft onClick={prev} />
        <div className="flex items-end justify-center gap-2 w-full max-w-6xl px-10" style={{ minHeight: 460 }}>
          {visible5.map((lookIdx, posIdx) => {
            const pos = POSITIONS_5[posIdx];
            return (
              <div
                key={lookIdx}
                className="relative flex-shrink-0 rounded-lg overflow-hidden transition-all duration-500 ease-in-out"
                style={{ width: `${pos.widthPct}%`, height: pos.heightPx, zIndex: pos.z, opacity: pos.opacity }}
              >
                <img src={looks[lookIdx].image} alt={looks[lookIdx].alt}
                  className="w-full h-full object-cover object-top" />
                <ShopBtn />
              </div>
            );
          })}
        </div>
        <ArrowRight onClick={next} />
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {looks.map((_, i) => (
          <button
            key={i}
            onClick={() => setCenter(i)}
            className={`rounded-full transition-all duration-300 border-none cursor-pointer p-0
              ${i === center
                ? "w-5 h-2 bg-gray-800"
                : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
              }`}
          />
        ))}
      </div>

    </section>
  );
};

export default CuratedLooks;