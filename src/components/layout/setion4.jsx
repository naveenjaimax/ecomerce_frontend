import { useState, useEffect } from "react";

const looks = [
    { id: 1, image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80",  label: "Beach Casual"  },
    { id: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", label: "Summer Breeze" },
    { id: 3, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80", label: "Resort Wear"   },
    { id: 4, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80", label: "Coastal Chic"  },
    { id: 5, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80", label: "Street Style"  },
    { id: 6, image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80", label: "Smart Casual"  },
    { id: 7, image: "https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=600&q=80", label: "Evening Look"  },
];

// Hook: returns how many cards to show based on window width
const useVisibleCount = () => {
    const getCount = () => {
        if (typeof window === "undefined") return 4;
        if (window.innerWidth < 480)  return 1;
        if (window.innerWidth < 768)  return 2;
        if (window.innerWidth < 1024) return 3;
        return 4;
    };
    const [count, setCount] = useState(getCount);
    useEffect(() => {
        const handler = () => setCount(getCount());
        window.addEventListener("resize", handler);
        return () => window.removeEventListener("resize", handler);
    }, []);
    return count;
};

const ShareIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5"  r="3" /><circle cx="6"  cy="12" r="3" /><circle cx="18" cy="19" r="3" />
        <line x1="8.59"  y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51"  x2="8.59"  y2="10.49" />
    </svg>
);

const ArrowBtn = ({ direction, onClick, disabled }) => (
    <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="flex items-center justify-center rounded-full border border-gray-900
                   bg-white text-gray-900 transition-all duration-200 shrink-0
                   w-9 h-9 sm:w-11 sm:h-11
                   hover:bg-gray-900 hover:text-white
                   disabled:opacity-20 disabled:cursor-default disabled:hover:bg-white disabled:hover:text-gray-900"
        style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
    >
        {direction === "left"
            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
        }
    </button>
);

const ShopTheLook = () => {
    const [copied, setCopied]     = useState(null);
    const [startIdx, setStartIdx] = useState(0);
    const visible                 = useVisibleCount();

    // Reset startIdx when visible count changes to avoid going out of bounds
    useEffect(() => { setStartIdx(0); }, [visible]);

    const maxStart = Math.max(0, looks.length - visible);
    const canPrev  = startIdx > 0;
    const canNext  = startIdx < maxStart;

    const prev = () => { if (canPrev) setStartIdx((i) => i - 1); };
    const next = () => { if (canNext) setStartIdx((i) => i + 1); };

    const handleShare = (id) => { setCopied(id); setTimeout(() => setCopied(null), 1800); };

    const visibleLooks = looks.slice(startIdx, startIdx + visible);

    const dotCount = maxStart + 1;

    return (
        <section className="bg-white py-10 sm:py-12 md:py-14 lg:py-16"
            style={{ fontFamily: "'Georgia', serif" }}>
            <div className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-10 lg:px-12">

                {/* ── Header: title left, arrows right ── */}
                <div className="flex items-center justify-between mb-6 sm:mb-7 md:mb-8">
                    <h2 className="m-0 font-normal text-gray-900"
                        style={{
                            fontFamily: "'Georgia', 'Times New Roman', serif",
                            fontSize: "clamp(18px, 3vw, 30px)",
                            letterSpacing: "-0.3px",
                        }}>
                        Shop The Look
                    </h2>
                    <div className="flex gap-2 sm:gap-2.5">
                        <ArrowBtn direction="left"  onClick={prev} disabled={!canPrev} />
                        <ArrowBtn direction="right" onClick={next} disabled={!canNext} />
                    </div>
                </div>

                {/* ── Cards grid ── */}
                <div
                    className="grid gap-3 sm:gap-4"
                    style={{ gridTemplateColumns: `repeat(${visible}, 1fr)` }}
                >
                    {visibleLooks.map((look) => (
                        <div
                            key={look.id}
                            className="relative overflow-hidden rounded-sm bg-gray-100 cursor-pointer group"
                            style={{ aspectRatio: "3 / 4", animation: "stlFadeIn 0.32s ease" }}
                        >
                            <img
                                src={look.image}
                                alt={look.label}
                                className="w-full h-full object-cover object-top block
                                           transition-transform duration-400 group-hover:scale-105"
                            />

                            {/* Label bar */}
                            <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5
                                            bg-gradient-to-t from-black/60 to-transparent">
                                <p className="m-0 text-white font-semibold leading-none
                                              text-[11px] sm:text-[12px] md:text-[13px]"
                                    style={{ fontFamily: "'Arial', sans-serif", letterSpacing: "0.04em" }}>
                                    {look.label}
                                </p>
                            </div>

                            {/* Share button */}
                            <button
                                type="button"
                                onClick={() => handleShare(look.id)}
                                className="absolute top-2.5 right-2.5 flex items-center justify-center
                                           bg-white border-none rounded-lg cursor-pointer text-gray-700
                                           transition-all duration-150 hover:scale-110 z-10
                                           w-8 h-8 sm:w-9 sm:h-9"
                                style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.12)" }}
                                title="Share this look"
                            >
                                {copied === look.id
                                    ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                                        stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"
                                        strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    : <ShareIcon />
                                }
                            </button>
                        </div>
                    ))}
                </div>

                {/* ── Dot indicators ── */}
                {dotCount > 1 && (
                    <div className="flex justify-center gap-1.5 mt-5">
                        {Array.from({ length: dotCount }).map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setStartIdx(i)}
                                className="h-[7px] rounded-full border-none cursor-pointer p-0
                                           transition-all duration-250"
                                style={{
                                    width: i === startIdx ? 20 : 7,
                                    background: i === startIdx ? "#111" : "#ccc",
                                }}
                            />
                        ))}
                    </div>
                )}

                {/* ── Explore All CTA ── */}
                <div className="flex justify-center mt-8 sm:mt-10">
                    <button
                        type="button"
                        className="bg-transparent border border-gray-900 text-gray-900
                                   font-semibold uppercase tracking-[2px] cursor-pointer
                                   transition-all duration-200
                                   hover:bg-gray-900 hover:text-white
                                   text-[11px] sm:text-[12px]
                                   px-7 py-3 sm:px-10 sm:py-3.5"
                        style={{ fontFamily: "'Arial', sans-serif" }}
                    >
                        Explore All Looks
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes stlFadeIn {
                    from { opacity: 0; transform: translateX(14px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
            `}</style>
        </section>
    );
};

export default ShopTheLook;