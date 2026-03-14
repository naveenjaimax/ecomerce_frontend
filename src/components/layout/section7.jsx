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

// Each position offset from center: -2, -1, 0, +1, +2
// Defines scale, height, z-index, opacity, horizontal offset
const POSITIONS = [
  { scale: "w-[13%]",  height: "h-[260px]", z: "z-10",  opacity: "opacity-80",  translate: "-translate-x-2" },
  { scale: "w-[18%]",  height: "h-[370px]", z: "z-20",  opacity: "opacity-90",  translate: "" },
  { scale: "w-[26%]",  height: "h-[440px]", z: "z-30",  opacity: "opacity-100", translate: "" },
  { scale: "w-[18%]",  height: "h-[370px]", z: "z-20",  opacity: "opacity-90",  translate: "" },
  { scale: "w-[13%]",  height: "h-[260px]", z: "z-10",  opacity: "opacity-80",  translate: "translate-x-2" },
];

const CuratedLooks = () => {
  const [center, setCenter] = useState(2);

  const prev = () => setCenter((c) => (c - 1 + looks.length) % looks.length);
  const next = () => setCenter((c) => (c + 1) % looks.length);

  // Get 5 indices: center-2, center-1, center, center+1, center+2
  const visible = [-2, -1, 0, 1, 2].map(
    (offset) => (center + offset + looks.length) % looks.length
  );

  return (
    <section className="bg-[#f5f3f0] py-10 px-4 overflow-hidden">

      {/* Title */}
      <h2 className="text-center text-base font-medium tracking-widest text-gray-700 mb-8">
        Curated Looks For You
      </h2>

      {/* Carousel wrapper */}
      <div className="relative flex items-center justify-center">

        {/* Left arrow */}
        <button
          onClick={prev}
          className="absolute left-2 z-40 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Cards row */}
        <div className="flex items-end justify-center gap-2 w-full max-w-6xl px-10 min-h-[460px]">
          {visible.map((lookIdx, posIdx) => {
            const look   = looks[lookIdx];
            const pos    = POSITIONS[posIdx];
            const isCenter = posIdx === 2;

            return (
              <div
                key={lookIdx}
                className={`
                  relative flex-shrink-0 rounded-lg overflow-hidden
                  ${pos.scale} ${pos.height} ${pos.z} ${pos.opacity}
                  transition-all duration-500 ease-in-out
                  ${pos.translate}
                `}
              >
                <img
                  src={look.image}
                  alt={look.alt}
                  className="w-full h-full object-cover object-top"
                />

                {/* Shop All pill — bottom of each card */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                  <button className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-gray-800 text-[10px] font-semibold px-3 py-1.5 rounded-full shadow hover:bg-white transition-colors whitespace-nowrap">
                    {/* small icon */}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    Shop All
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          className="absolute right-2 z-40 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

      </div>
    </section>
  );
};

export default CuratedLooks;