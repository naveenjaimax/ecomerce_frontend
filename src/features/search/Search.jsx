import { useState, useRef, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useSearchProductsQuery } from "../../components/sections/categroryapisice";

// ── Click outside hook ────────────────────────────────────────────────
const useClickOutside = (ref, handler) => {
    useEffect(() => {
        const listener = (e) => {
            if (!ref.current || ref.current.contains(e.target)) return;
            handler();
        };
        document.addEventListener("mousedown", listener);
        return () => document.removeEventListener("mousedown", listener);
    }, [ref, handler]);
};

// ── Filter config ─────────────────────────────────────────────────────
const FILTER_GROUPS = [
    {
        label: "Category",
        key: "category",
        options: ["Shirts", "T-Shirts", "Jeans", "Jackets", "Shorts", "Hoodies", "Blazers", "Track Pants", "Kurtas", "Dresses"],
    },
    {
        label: "Price Range",
        key: "price",
        options: ["Under ₹500", "₹500 – ₹1,000", "₹1,000 – ₹2,000", "₹2,000 – ₹5,000", "Above ₹5,000"],
    },
    {
        label: "Sizes",
        key: "sizes",
        options: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    },
    {
        label: "Color",
        key: "color",
        options: ["White", "Black", "Navy", "Blue", "Green", "Red", "Grey", "Brown", "Beige", "Olive"],
    },
    {
        label: "Fit",
        key: "fit",
        options: ["Regular", "Slim", "Relaxed", "Oversized", "Skinny"],
    },
    {
        label: "Sleeves",
        key: "sleeves",
        options: ["Full Sleeve", "Half Sleeve", "Sleeveless", "3/4 Sleeve"],
    },
    {
        label: "Pattern",
        key: "pattern",
        options: ["Solid", "Striped", "Checked", "Printed", "Textured", "Embroidered"],
    },
    {
        label: "Discount",
        key: "discount",
        options: ["10% and above", "20% and above", "30% and above", "40% and above", "50% and above"],
    },
    {
        label: "Occasion",
        key: "occasion",
        options: ["Casual", "Formal", "Party", "Sports", "Ethnic", "Wedding"],
    },
];

const SORT_OPTIONS = [
    { label: "Relevance", value: "relevance" },
    { label: "Price: Low to High", value: "price_asc" },
    { label: "Price: High to Low", value: "price_desc" },
    { label: "Newest First", value: "newest" },
];

const COLOR_MAP = {
    white: "#ffffff", black: "#111111", navy: "#1a237e", blue: "#1565c0",
    green: "#2e7d32", red: "#c62828", grey: "#757575", gray: "#757575",
    brown: "#4e342e", beige: "#d7ccc8", olive: "#827717",
};

// ── Sidebar Filter Group ──────────────────────────────────────────────
const FilterGroup = ({ group, selected, onToggle, onClear }) => {
    const [open, setOpen] = useState(true);
    const count = selected.length;

    return (
        <div className="border-b border-gray-100 py-4">
            {/* Header */}
            <button
                onClick={() => setOpen(v => !v)}
                className="w-full flex items-center justify-between bg-transparent border-none
          cursor-pointer p-0 mb-0"
            >
                <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-gray-800">
                        {group.label}
                    </span>
                    {count > 0 && (
                        <span className="bg-[#ee7361] text-white text-[9px] font-bold rounded-full
              w-4 h-4 flex items-center justify-center">
                            {count}
                        </span>
                    )}
                </div>
                <svg
                    width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="#aaa" strokeWidth="2.5"
                    style={{
                        transform: open ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s",
                        flexShrink: 0,
                    }}
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {/* Options */}
            {open && (
                <div className="mt-3 flex flex-col gap-0">
                    {/* Special color rendering */}
                    {group.key === "color" ? (
                        <div className="flex flex-wrap gap-2 mt-1">
                            {group.options.map(opt => {
                                const hex = COLOR_MAP[opt.toLowerCase()] || "#ccc";
                                const isSelected = selected.includes(opt);
                                return (
                                    <button
                                        key={opt}
                                        onClick={() => onToggle(opt)}
                                        title={opt}
                                        className="flex flex-col items-center gap-1 bg-transparent border-none
                      cursor-pointer p-0 group"
                                    >
                                        <span
                                            className="w-6 h-6 rounded-full border-2 transition-all"
                                            style={{
                                                backgroundColor: hex,
                                                borderColor: isSelected ? "#ee7361" : "#e0e0e0",
                                                boxShadow: isSelected ? "0 0 0 2px #ee736140" : "none",
                                                outline: opt.toLowerCase() === "white" ? "1px solid #e5e7eb" : "none",
                                            }}
                                        />
                                        <span className={`text-[9px] font-medium transition-colors
                      ${isSelected ? "text-[#ee7361]" : "text-gray-400 group-hover:text-gray-600"}`}>
                                            {opt}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    ) : group.key === "sizes" ? (
                        <div className="flex flex-wrap gap-1.5 mt-1">
                            {group.options.map(opt => {
                                const isSelected = selected.includes(opt);
                                return (
                                    <button
                                        key={opt}
                                        onClick={() => onToggle(opt)}
                                        className={`text-[11px] font-semibold px-2.5 py-1 border rounded-sm
                      cursor-pointer transition-all bg-white
                      ${isSelected
                                                ? "border-[#ee7361] text-[#ee7361] bg-[#fff5f3]"
                                                : "border-gray-200 text-gray-600 hover:border-gray-500"
                                            }`}
                                    >
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>
                    ) : (
                        group.options.map(opt => {
                            const isSelected = selected.includes(opt);
                            return (
                                <label
                                    key={opt}
                                    className="flex items-center gap-2.5 py-1.5 cursor-pointer group"
                                >
                                    <span
                                        className={`w-4 h-4 rounded-sm border-[1.5px] flex items-center
                      justify-center shrink-0 transition-all
                      ${isSelected
                                                ? "bg-[#ee7361] border-[#ee7361]"
                                                : "bg-white border-gray-300 group-hover:border-gray-500"
                                            }`}
                                        onClick={() => onToggle(opt)}
                                    >
                                        {isSelected && (
                                            <svg width="9" height="9" viewBox="0 0 24 24" fill="none"
                                                stroke="white" strokeWidth="3.5" strokeLinecap="round">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        )}
                                    </span>
                                    <span
                                        onClick={() => onToggle(opt)}
                                        className={`text-[12px] font-medium transition-colors select-none
                      ${isSelected ? "text-[#ee7361]" : "text-gray-600 group-hover:text-gray-900"}`}
                                    >
                                        {opt}
                                    </span>
                                </label>
                            );
                        })
                    )}

                    {/* Clear group */}
                    {count > 0 && (
                        <button
                            onClick={onClear}
                            className="mt-2 text-[10px] font-bold uppercase tracking-wide
                text-gray-400 hover:text-[#ee7361] bg-transparent border-none
                cursor-pointer p-0 text-left transition-colors"
                        >
                            Clear {group.label}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

// ── Sort dropdown ─────────────────────────────────────────────────────
const SortDropdown = ({ sortBy, setSortBy }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useClickOutside(ref, () => setOpen(false));
    const selected = SORT_OPTIONS.find(o => o.value === sortBy);

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen(v => !v)}
                className="flex items-center gap-1.5 text-[12px] font-medium text-gray-600
          cursor-pointer bg-transparent border border-gray-200 rounded-sm
          px-3 py-[7px] hover:border-gray-500 transition-colors whitespace-nowrap"
            >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M7 12h10M11 18h2" />
                </svg>
                Sort: <span className="font-bold text-gray-900">{selected?.label}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5"
                    style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {open && (
                <div
                    className="absolute right-0 bg-white border border-gray-200 rounded-md
            shadow-2xl overflow-hidden"
                    style={{ top: "calc(100% + 6px)", minWidth: 200, zIndex: 99999 }}
                >
                    {SORT_OPTIONS.map(opt => (
                        <button
                            key={opt.value}
                            onClick={() => { setSortBy(opt.value); setOpen(false); }}
                            className={`w-full text-left px-4 py-2.5 text-[12px] font-medium
                cursor-pointer border-none flex items-center justify-between transition-colors
                ${sortBy === opt.value
                                    ? "bg-[#fff5f3] text-[#ee7361]"
                                    : "bg-white text-gray-700 hover:bg-gray-50"
                                }`}
                        >
                            {opt.label}
                            {sortBy === opt.value && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                                    stroke="#ee7361" strokeWidth="2.5">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

// ── Product Card ──────────────────────────────────────────────────────
const SearchProductCard = ({ product }) => {
    const [wished, setWished] = useState(false);
    const [showSizes, setShowSizes] = useState(false);
    const [hoveredImg, setHoveredImg] = useState(false);

    const sortedImages = [...(product.images || [])].sort((a, b) =>
        a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
    );
    const primaryImg = sortedImages[0]?.url || "";
    const hoverImg = sortedImages[1]?.url || "";

    const discount =
        product.mrp && product.minPrice
            ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
            : 0;

    const primaryColour = product.availableColours?.[0] || "";

    return (
        <div className="group flex flex-col">

            {/* Image */}
            <div
                className="relative overflow-hidden bg-[#f5f3f0]"
                style={{ aspectRatio: "3/4" }}
                onMouseEnter={() => { setHoveredImg(true); setShowSizes(true); }}
                onMouseLeave={() => { setHoveredImg(false); setShowSizes(false); }}
            >
                <Link to={`/product/${product._id}`}> 
                    <img
                        src={hoveredImg && hoverImg ? hoverImg : primaryImg}
                        alt={product.name}
                        className="w-full h-full object-cover object-top
              transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>

                {/* Heart */}
                <button
                    onClick={() => setWished(v => !v)}
                    className="absolute top-2.5 right-2.5 bg-white rounded-full w-8 h-8 flex
            items-center justify-center shadow border border-gray-100
            hover:scale-110 transition-transform cursor-pointer z-10 p-0"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24"
                        fill={wished ? "#ee7361" : "none"}
                        stroke={wished ? "#ee7361" : "#aaa"}
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>

                {/* Discount badge */}
                {discount > 0 && (
                    <div className="absolute top-2.5 left-2.5 bg-white px-1.5 py-[2px] text-[9px]
            font-bold text-[#ee7361] border border-[#ee7361]/20 rounded-sm z-10">
                        {discount}% OFF
                    </div>
                )}

                {/* Sizes popup */}
                <div
                    className="absolute bottom-0 left-0 right-0 bg-white/96 border-t border-gray-100
            px-3 py-2.5 transition-all duration-200"
                    style={{
                        transform: showSizes && product.availableSizes?.length > 0
                            ? "translateY(0)" : "translateY(100%)",
                        opacity: showSizes && product.availableSizes?.length > 0 ? 1 : 0,
                    }}
                >
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1 m-0 font-bold">
                        Sizes
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {product.availableSizes?.map(size => (
                            <span key={size}
                                className="text-[11px] text-gray-600 font-medium cursor-pointer
                  hover:text-[#ee7361] transition-colors">
                                {size}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="pt-2.5 pb-4 px-0.5">

                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#ee7361] mb-0.5 m-0">
                    {product.brand}
                </p>

                {/* Category label */}
                <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-gray-400 mb-1 m-0">
                    {product.subCategory || product.category}
                </p>


                <Link to={`/product/${product.slug}`} className="no-underline">
                    <p
                        className="text-[12px] text-gray-800 font-medium leading-snug m-0 mb-1.5
              hover:text-[#ee7361] transition-colors"
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                        }}
                    >
                        {product.name}
                    </p>
                </Link>

                {product.shortDescription && (
                    <p
                        className="text-[11px] text-gray-400 leading-snug m-0 mb-2"
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                        }}
                    >
                        {product.shortDescription}
                    </p>
                )}

                <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                    {product.mrp > product.minPrice && (
                        <span className="text-[11px] text-gray-400 line-through">
                            ₹{product.mrp?.toLocaleString("en-IN")}
                        </span>
                    )}
                    <span className="text-[13px] font-bold text-gray-900">
                        ₹{(product.minPrice ?? product.mrp)?.toLocaleString("en-IN")}
                    </span>
                    {discount > 0 && (
                        <span className="text-[11px] font-bold text-[#ee7361]">
                            {discount}% OFF
                        </span>
                    )}
                </div>

                {primaryColour && (
                    <div className="flex items-center gap-1.5">
                        <span
                            className="w-3 h-3 rounded-full border border-gray-200 shrink-0"
                            style={{ backgroundColor: primaryColour.toLowerCase() }}
                        />
                        <span className="text-[10px] text-gray-500">{primaryColour}</span>
                        {product.availableColours?.length > 1 && (
                            <span className="text-[10px] text-gray-400">
                                +{product.availableColours.length - 1}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// ── Skeleton ──────────────────────────────────────────────────────────
const SkeletonCard = () => (
    <div className="animate-pulse">
        <div className="bg-gray-200 rounded-sm" style={{ aspectRatio: "3/4" }} />
        <div className="pt-3 flex flex-col gap-2">
            <div className="h-2.5 bg-gray-200 rounded w-1/3" />
            <div className="h-3.5 bg-gray-200 rounded w-4/5" />
            <div className="h-3   bg-gray-200 rounded w-2/5" />
        </div>
    </div>
);

// ── Main Page ─────────────────────────────────────────────────────────
const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const q = searchParams.get("q") || "";
    const [sortBy, setSortBy] = useState("relevance");
    const [activeFilters, setActiveFilters] = useState({});
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

    const { data, isLoading, isFetching, error } = useSearchProductsQuery(q, {
        skip: !q.trim(),
    });

    const rawProducts = data?.data || [];
    const loading = isLoading || isFetching;

    // Client sort
    const sorted = [...rawProducts].sort((a, b) => {
        if (sortBy === "price_asc") return (a.minPrice ?? 0) - (b.minPrice ?? 0);
        if (sortBy === "price_desc") return (b.minPrice ?? 0) - (a.minPrice ?? 0);
        if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
        return 0;
    });

    const totalActiveFilters = Object.values(activeFilters)
        .reduce((acc, arr) => acc + arr.length, 0);

    const toggleFilter = (key, val) => {
        setActiveFilters(prev => {
            const curr = prev[key] || [];
            return {
                ...prev,
                [key]: curr.includes(val) ? curr.filter(v => v !== val) : [...curr, val],
            };
        });
    };

    const clearGroup = (key) => {
        setActiveFilters(prev => ({ ...prev, [key]: [] }));
    };

    const clearAll = () => setActiveFilters({});

    // ── Sidebar JSX ──
    const SidebarContent = () => (
        <div className="w-full">
            {/* Sidebar header */}
            <div className="flex items-center justify-between mb-2 pb-3 border-b border-gray-100">
                <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-gray-900">
                    Filters
                </span>
                {totalActiveFilters > 0 && (
                    <button
                        onClick={clearAll}
                        className="text-[11px] font-bold text-[#ee7361] bg-transparent border-none
              cursor-pointer p-0 hover:underline"
                    >
                        Clear all ({totalActiveFilters})
                    </button>
                )}
            </div>

            {/* Active filter chips */}
            {totalActiveFilters > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                    {Object.entries(activeFilters).map(([key, vals]) =>
                        vals.map(val => (
                            <span
                                key={`${key}-${val}`}
                                className="flex items-center gap-1 bg-[#fff5f3] border border-[#ee7361]/30
                  text-[#ee7361] text-[10px] font-medium px-2 py-1 rounded-sm"
                            >
                                {val}
                                <button
                                    onClick={() => toggleFilter(key, val)}
                                    className="bg-transparent border-none cursor-pointer p-0 text-[#ee7361]
                    hover:text-red-600 leading-none text-[12px]"
                                >
                                    ×
                                </button>
                            </span>
                        ))
                    )}
                </div>
            )}

            {/* Filter groups */}
            {FILTER_GROUPS.map(group => (
                <FilterGroup
                    key={group.key}
                    group={group}
                    selected={activeFilters[group.key] || []}
                    onToggle={(val) => toggleFilter(group.key, val)}
                    onClear={() => clearGroup(group.key)}
                />
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-white">

            {/* ── Page title ── */}
            <div className="text-center pt-8 pb-6 border-b border-gray-100">
                <h1
                    className="m-0 uppercase tracking-[0.18em]"
                    style={{
                        fontFamily: "Georgia, 'Times New Roman', serif",
                        fontSize: "clamp(16px, 2.5vw, 28px)",
                        fontWeight: 400,
                        color: "#aaa",
                    }}
                >
                    {q ? (
                        <>
                            Results for{" "}
                            <span style={{ color: "#111", fontWeight: 700 }}>
                                {q.toUpperCase()}
                            </span>
                        </>
                    ) : "Search Products"}
                </h1>
                {!loading && sorted.length > 0 && (
                    <p className="text-[12px] text-gray-400 m-0 mt-1">
                        {sorted.length.toLocaleString("en-IN")} items found
                    </p>
                )}
            </div>

            {/* ── Body: sidebar + results ── */}
            <div className="max-w-[1400px] mx-auto flex">

                {/* ═══════════ LEFT SIDEBAR (desktop) ═══════════ */}
                <aside
                    className="hidden lg:block shrink-0 border-r border-gray-100 overflow-y-auto"
                    style={{
                        width: 240,
                        minHeight: "calc(100vh - 120px)",
                        position: "sticky",
                        top: 58,
                        maxHeight: "calc(100vh - 58px)",
                    }}
                >
                    <div className="px-5 py-5">
                        <SidebarContent />
                    </div>
                </aside>

                {/* ═══════════ RIGHT: toolbar + grid ═══════════ */}
                <main className="flex-1 min-w-0 px-5 lg:px-6 py-5">

                    {/* Toolbar */}
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100 gap-3">

                        {/* Mobile: filter button */}
                        <button
                            onClick={() => setMobileFilterOpen(true)}
                            className="lg:hidden flex items-center gap-2 text-[12px] font-bold uppercase
                tracking-wide text-gray-700 border border-gray-300 rounded-sm px-3 py-2
                cursor-pointer bg-white hover:border-gray-600 transition-colors"
                        >
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2">
                                <line x1="4" y1="6" x2="20" y2="6" />
                                <line x1="8" y1="12" x2="16" y2="12" />
                                <line x1="11" y1="18" x2="13" y2="18" />
                            </svg>
                            Filters
                            {totalActiveFilters > 0 && (
                                <span className="bg-[#ee7361] text-white text-[9px] rounded-full
                  w-4 h-4 flex items-center justify-center font-bold">
                                    {totalActiveFilters}
                                </span>
                            )}
                        </button>

                        {/* Desktop: active filter chips */}
                        <div className="hidden lg:flex items-center gap-2 flex-wrap flex-1">
                            {totalActiveFilters === 0 ? (
                                <span className="text-[12px] text-gray-400">No filters applied</span>
                            ) : (
                                <>
                                    {Object.entries(activeFilters).map(([key, vals]) =>
                                        vals.map(val => (
                                            <span
                                                key={`${key}-${val}`}
                                                className="flex items-center gap-1 bg-[#fff5f3] border border-[#ee7361]/30
                          text-[#ee7361] text-[10px] font-medium px-2 py-1 rounded-sm"
                                            >
                                                {val}
                                                <button
                                                    onClick={() => toggleFilter(key, val)}
                                                    className="bg-transparent border-none cursor-pointer p-0
                            text-[#ee7361] hover:text-red-600 text-[12px] leading-none"
                                                >
                                                    ×
                                                </button>
                                            </span>
                                        ))
                                    )}
                                    <button
                                        onClick={clearAll}
                                        className="text-[10px] font-bold text-gray-400 hover:text-[#ee7361]
                      bg-transparent border-none cursor-pointer p-0 ml-1 transition-colors"
                                    >
                                        Clear all
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Sort */}
                        <div className="ml-auto shrink-0">
                            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
                        </div>
                    </div>

                    {/* No query */}
                    {!q && (
                        <div className="flex flex-col items-center justify-center py-40 text-center gap-4">
                            <svg className="text-gray-200" width="56" height="56" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="1">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <p className="text-[16px] text-gray-400 tracking-[0.12em] uppercase m-0"
                                style={{ fontFamily: "Georgia, serif" }}>
                                What are you looking for?
                            </p>
                        </div>
                    )}

                    {/* Loading */}
                    {loading && q && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
                        </div>
                    )}

                    {/* Error */}
                    {error && !loading && (
                        <div className="flex flex-col items-center py-32 text-center gap-4">
                            <p className="text-[14px] text-gray-500 font-medium m-0">
                                Something went wrong
                            </p>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-5 py-2 text-[11px] font-bold uppercase tracking-widest
                  border border-[#ee7361] text-[#ee7361] rounded bg-transparent
                  cursor-pointer hover:bg-[#ee7361] hover:text-white transition-all"
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    {/* No results */}
                    {!loading && !error && q && sorted.length === 0 && (
                        <div className="flex flex-col items-center py-36 text-center gap-3">
                            <svg className="text-gray-200 mb-2" width="52" height="52"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="8" y1="11" x2="14" y2="11" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <p className="text-[18px] text-gray-700 m-0"
                                style={{ fontFamily: "Georgia, serif" }}>
                                No results for <em>"{q}"</em>
                            </p>
                            <p className="text-[12px] text-gray-400 m-0 max-w-xs leading-relaxed">
                                Check your spelling or try a broader search term
                            </p>
                            <Link to="/"
                                className="mt-3 px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest
                  bg-gray-900 text-white no-underline rounded
                  hover:bg-[#ee7361] transition-colors">
                                Browse All
                            </Link>
                        </div>
                    )}

                    {/* Grid */}
                    {!loading && !error && sorted.length > 0 && (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                                {sorted.map(product => (
                                    <SearchProductCard key={product._id} product={product} />
                                ))}
                            </div>
                            <p className="text-center text-[11px] text-gray-300 tracking-[0.2em]
                uppercase mt-14 pb-6">
                                — {sorted.length} results for "{q}" —
                            </p>
                        </>
                    )}
                </main>
            </div>

            {/* ═══════════ MOBILE FILTER DRAWER ═══════════ */}
            {mobileFilterOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/40 z-[99998]"
                        onClick={() => setMobileFilterOpen(false)}
                    />
                    {/* Drawer */}
                    <div
                        className="fixed left-0 top-0 bottom-0 bg-white z-[99999] overflow-y-auto
              shadow-2xl"
                        style={{ width: "min(320px, 85vw)" }}
                    >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                            <span className="text-[13px] font-bold uppercase tracking-widest text-gray-900">
                                Filters {totalActiveFilters > 0 && `(${totalActiveFilters})`}
                            </span>
                            <button
                                onClick={() => setMobileFilterOpen(false)}
                                className="bg-transparent border-none cursor-pointer text-gray-500
                  hover:text-gray-900 text-xl leading-none p-0"
                            >
                                ×
                            </button>
                        </div>
                        <div className="px-5 py-4">
                            <SidebarContent />
                        </div>
                        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-3">
                            <button
                                onClick={() => setMobileFilterOpen(false)}
                                className="w-full py-3 text-[12px] font-bold uppercase tracking-widest
                  bg-[#ee7361] text-white rounded cursor-pointer border-none
                  hover:bg-[#e5614f] transition-colors"
                            >
                                View {sorted.length} Results
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default SearchPage;