// import { useState, useRef, useEffect } from "react";
// import { useSearchParams, Link } from "react-router-dom";
// import { useSearchProductsQuery } from "../../components/sections/categroryapisice";

// // ── Click outside hook ────────────────────────────────────────────────
// const useClickOutside = (ref, handler) => {
//     useEffect(() => {
//         const listener = (e) => {
//             if (!ref.current || ref.current.contains(e.target)) return;
//             handler();
//         };
//         document.addEventListener("mousedown", listener);
//         return () => document.removeEventListener("mousedown", listener);
//     }, [ref, handler]);
// };

// // ── Filter config ─────────────────────────────────────────────────────
// const FILTER_GROUPS = [
//     {
//         label: "Category",
//         key: "category",
//         options: ["Shirts", "T-Shirts", "Jeans", "Jackets", "Shorts", "Hoodies", "Blazers", "Track Pants", "Kurtas", "Dresses"],
//     },
//     {
//         label: "Price Range",
//         key: "price",
//         options: ["Under ₹500", "₹500 – ₹1,000", "₹1,000 – ₹2,000", "₹2,000 – ₹5,000", "Above ₹5,000"],
//     },
//     {
//         label: "Sizes",
//         key: "sizes",
//         options: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
//     },
//     {
//         label: "Color",
//         key: "color",
//         options: ["White", "Black", "Navy", "Blue", "Green", "Red", "Grey", "Brown", "Beige", "Olive"],
//     },
//     {
//         label: "Fit",
//         key: "fit",
//         options: ["Regular", "Slim", "Relaxed", "Oversized", "Skinny"],
//     },
//     {
//         label: "Sleeves",
//         key: "sleeves",
//         options: ["Full Sleeve", "Half Sleeve", "Sleeveless", "3/4 Sleeve"],
//     },
//     {
//         label: "Pattern",
//         key: "pattern",
//         options: ["Solid", "Striped", "Checked", "Printed", "Textured", "Embroidered"],
//     },
//     {
//         label: "Discount",
//         key: "discount",
//         options: ["10% and above", "20% and above", "30% and above", "40% and above", "50% and above"],
//     },
//     {
//         label: "Occasion",
//         key: "occasion",
//         options: ["Casual", "Formal", "Party", "Sports", "Ethnic", "Wedding"],
//     },
// ];

// const SORT_OPTIONS = [
//     { label: "Relevance", value: "relevance" },
//     { label: "Price: Low to High", value: "price_asc" },
//     { label: "Price: High to Low", value: "price_desc" },
//     { label: "Newest First", value: "newest" },
// ];

// const COLOR_MAP = {
//     white: "#ffffff", black: "#111111", navy: "#1a237e", blue: "#1565c0",
//     green: "#2e7d32", red: "#c62828", grey: "#757575", gray: "#757575",
//     brown: "#4e342e", beige: "#d7ccc8", olive: "#827717",
// };

// // ── Sidebar Filter Group ──────────────────────────────────────────────
// const FilterGroup = ({ group, selected, onToggle, onClear }) => {
//     const [open, setOpen] = useState(true);
//     const count = selected.length;

//     return (
//         <div className="border-b border-gray-100 py-4">
//             {/* Header */}
//             <button
//                 onClick={() => setOpen(v => !v)}
//                 className="w-full flex items-center justify-between bg-transparent border-none
//           cursor-pointer p-0 mb-0"
//             >
//                 <div className="flex items-center gap-2">
//                     <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-gray-800">
//                         {group.label}
//                     </span>
//                     {count > 0 && (
//                         <span className="bg-[#ee7361] text-white text-[9px] font-bold rounded-full
//               w-4 h-4 flex items-center justify-center">
//                             {count}
//                         </span>
//                     )}
//                 </div>
//                 <svg
//                     width="12" height="12" viewBox="0 0 24 24" fill="none"
//                     stroke="#aaa" strokeWidth="2.5"
//                     style={{
//                         transform: open ? "rotate(180deg)" : "rotate(0deg)",
//                         transition: "transform 0.2s",
//                         flexShrink: 0,
//                     }}
//                 >
//                     <path d="M6 9l6 6 6-6" />
//                 </svg>
//             </button>

//             {/* Options */}
//             {open && (
//                 <div className="mt-3 flex flex-col gap-0">
//                     {/* Special color rendering */}
//                     {group.key === "color" ? (
//                         <div className="flex flex-wrap gap-2 mt-1">
//                             {group.options.map(opt => {
//                                 const hex = COLOR_MAP[opt.toLowerCase()] || "#ccc";
//                                 const isSelected = selected.includes(opt);
//                                 return (
//                                     <button
//                                         key={opt}
//                                         onClick={() => onToggle(opt)}
//                                         title={opt}
//                                         className="flex flex-col items-center gap-1 bg-transparent border-none
//                       cursor-pointer p-0 group"
//                                     >
//                                         <span
//                                             className="w-6 h-6 rounded-full border-2 transition-all"
//                                             style={{
//                                                 backgroundColor: hex,
//                                                 borderColor: isSelected ? "#ee7361" : "#e0e0e0",
//                                                 boxShadow: isSelected ? "0 0 0 2px #ee736140" : "none",
//                                                 outline: opt.toLowerCase() === "white" ? "1px solid #e5e7eb" : "none",
//                                             }}
//                                         />
//                                         <span className={`text-[9px] font-medium transition-colors
//                       ${isSelected ? "text-[#ee7361]" : "text-gray-400 group-hover:text-gray-600"}`}>
//                                             {opt}
//                                         </span>
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     ) : group.key === "sizes" ? (
//                         <div className="flex flex-wrap gap-1.5 mt-1">
//                             {group.options.map(opt => {
//                                 const isSelected = selected.includes(opt);
//                                 return (
//                                     <button
//                                         key={opt}
//                                         onClick={() => onToggle(opt)}
//                                         className={`text-[11px] font-semibold px-2.5 py-1 border rounded-sm
//                       cursor-pointer transition-all bg-white
//                       ${isSelected
//                                                 ? "border-[#ee7361] text-[#ee7361] bg-[#fff5f3]"
//                                                 : "border-gray-200 text-gray-600 hover:border-gray-500"
//                                             }`}
//                                     >
//                                         {opt}
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     ) : (
//                         group.options.map(opt => {
//                             const isSelected = selected.includes(opt);
//                             return (
//                                 <label
//                                     key={opt}
//                                     className="flex items-center gap-2.5 py-1.5 cursor-pointer group"
//                                 >
//                                     <span
//                                         className={`w-4 h-4 rounded-sm border-[1.5px] flex items-center
//                       justify-center shrink-0 transition-all
//                       ${isSelected
//                                                 ? "bg-[#ee7361] border-[#ee7361]"
//                                                 : "bg-white border-gray-300 group-hover:border-gray-500"
//                                             }`}
//                                         onClick={() => onToggle(opt)}
//                                     >
//                                         {isSelected && (
//                                             <svg width="9" height="9" viewBox="0 0 24 24" fill="none"
//                                                 stroke="white" strokeWidth="3.5" strokeLinecap="round">
//                                                 <path d="M20 6L9 17l-5-5" />
//                                             </svg>
//                                         )}
//                                     </span>
//                                     <span
//                                         onClick={() => onToggle(opt)}
//                                         className={`text-[12px] font-medium transition-colors select-none
//                       ${isSelected ? "text-[#ee7361]" : "text-gray-600 group-hover:text-gray-900"}`}
//                                     >
//                                         {opt}
//                                     </span>
//                                 </label>
//                             );
//                         })
//                     )}

//                     {/* Clear group */}
//                     {count > 0 && (
//                         <button
//                             onClick={onClear}
//                             className="mt-2 text-[10px] font-bold uppercase tracking-wide
//                 text-gray-400 hover:text-[#ee7361] bg-transparent border-none
//                 cursor-pointer p-0 text-left transition-colors"
//                         >
//                             Clear {group.label}
//                         </button>
//                     )}
//                 </div>
//             )}
//         </div>
//     );
// };

// // ── Sort dropdown ─────────────────────────────────────────────────────
// const SortDropdown = ({ sortBy, setSortBy }) => {
//     const [open, setOpen] = useState(false);
//     const ref = useRef(null);
//     useClickOutside(ref, () => setOpen(false));
//     const selected = SORT_OPTIONS.find(o => o.value === sortBy);

//     return (
//         <div ref={ref} className="relative">
//             <button
//                 onClick={() => setOpen(v => !v)}
//                 className="flex items-center gap-1.5 text-[12px] font-medium text-gray-600
//           cursor-pointer bg-transparent border border-gray-200 rounded-sm
//           px-3 py-[7px] hover:border-gray-500 transition-colors whitespace-nowrap"
//             >
//                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
//                     stroke="currentColor" strokeWidth="2">
//                     <path d="M3 6h18M7 12h10M11 18h2" />
//                 </svg>
//                 Sort: <span className="font-bold text-gray-900">{selected?.label}</span>
//                 <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
//                     stroke="currentColor" strokeWidth="2.5"
//                     style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
//                     <path d="M6 9l6 6 6-6" />
//                 </svg>
//             </button>

//             {open && (
//                 <div
//                     className="absolute right-0 bg-white border border-gray-200 rounded-md
//             shadow-2xl overflow-hidden"
//                     style={{ top: "calc(100% + 6px)", minWidth: 200, zIndex: 99999 }}
//                 >
//                     {SORT_OPTIONS.map(opt => (
//                         <button
//                             key={opt.value}
//                             onClick={() => { setSortBy(opt.value); setOpen(false); }}
//                             className={`w-full text-left px-4 py-2.5 text-[12px] font-medium
//                 cursor-pointer border-none flex items-center justify-between transition-colors
//                 ${sortBy === opt.value
//                                     ? "bg-[#fff5f3] text-[#ee7361]"
//                                     : "bg-white text-gray-700 hover:bg-gray-50"
//                                 }`}
//                         >
//                             {opt.label}
//                             {sortBy === opt.value && (
//                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
//                                     stroke="#ee7361" strokeWidth="2.5">
//                                     <path d="M20 6L9 17l-5-5" />
//                                 </svg>
//                             )}
//                         </button>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// };

// // ── Product Card ──────────────────────────────────────────────────────
// const SearchProductCard = ({ product }) => {
//     const [wished, setWished] = useState(false);
//     const [showSizes, setShowSizes] = useState(false);
//     const [hoveredImg, setHoveredImg] = useState(false);

//     const sortedImages = [...(product.images || [])].sort((a, b) =>
//         a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
//     );
//     const primaryImg = sortedImages[0]?.url || "";
//     const hoverImg = sortedImages[1]?.url || "";

//     const discount =
//         product.mrp && product.minPrice
//             ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
//             : 0;

//     const primaryColour = product.availableColours?.[0] || "";

//     return (
//         <div className="group flex flex-col">

//             {/* Image */}
//             <div
//                 className="relative overflow-hidden bg-[#f5f3f0]"
//                 style={{ aspectRatio: "3/4" }}
//                 onMouseEnter={() => { setHoveredImg(true); setShowSizes(true); }}
//                 onMouseLeave={() => { setHoveredImg(false); setShowSizes(false); }}
//             >
//                 <Link to={`/product/${product._id}`}>
//                     <img
//                         src={hoveredImg && hoverImg ? hoverImg : primaryImg}
//                         alt={product.name}
//                         className="w-full h-full object-cover object-top
//               transition-transform duration-500 group-hover:scale-105"
//                     />
//                 </Link>

//                 {/* Heart */}
//                 <button
//                     onClick={() => setWished(v => !v)}
//                     className="absolute top-2.5 right-2.5 bg-white rounded-full w-8 h-8 flex
//             items-center justify-center shadow border border-gray-100
//             hover:scale-110 transition-transform cursor-pointer z-10 p-0"
//                 >
//                     <svg width="14" height="14" viewBox="0 0 24 24"
//                         fill={wished ? "#ee7361" : "none"}
//                         stroke={wished ? "#ee7361" : "#aaa"}
//                         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                         <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//                     </svg>
//                 </button>

//                 {/* Discount badge */}
//                 {discount > 0 && (
//                     <div className="absolute top-2.5 left-2.5 bg-white px-1.5 py-[2px] text-[9px]
//             font-bold text-[#ee7361] border border-[#ee7361]/20 rounded-sm z-10">
//                         {discount}% OFF
//                     </div>
//                 )}

//                 {/* Sizes popup */}
//                 <div
//                     className="absolute bottom-0 left-0 right-0 bg-white/96 border-t border-gray-100
//             px-3 py-2.5 transition-all duration-200"
//                     style={{
//                         transform: showSizes && product.availableSizes?.length > 0
//                             ? "translateY(0)" : "translateY(100%)",
//                         opacity: showSizes && product.availableSizes?.length > 0 ? 1 : 0,
//                     }}
//                 >
//                     <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1 m-0 font-bold">
//                         Sizes
//                     </p>
//                     <div className="flex flex-wrap gap-x-3 gap-y-1">
//                         {product.availableSizes?.map(size => (
//                             <span key={size}
//                                 className="text-[11px] text-gray-600 font-medium cursor-pointer
//                   hover:text-[#ee7361] transition-colors">
//                                 {size}
//                             </span>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* Info */}
//             <div className="pt-2.5 pb-4 px-0.5">

//                 <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#ee7361] mb-0.5 m-0">
//                     {product.brand}
//                 </p>

//                 {/* Category label */}
//                 <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-gray-400 mb-1 m-0">
//                     {product.subCategory || product.category}
//                 </p>


//                 <Link to={`/product/${product.slug}`} className="no-underline">
//                     <p
//                         className="text-[12px] text-gray-800 font-medium leading-snug m-0 mb-1.5
//               hover:text-[#ee7361] transition-colors"
//                         style={{
//                             display: "-webkit-box",
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: "vertical",
//                             overflow: "hidden",
//                         }}
//                     >
//                         {product.name}
//                     </p>
//                 </Link>

//                 {product.shortDescription && (
//                     <p
//                         className="text-[11px] text-gray-400 leading-snug m-0 mb-2"
//                         style={{
//                             display: "-webkit-box",
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: "vertical",
//                             overflow: "hidden",
//                         }}
//                     >
//                         {product.shortDescription}
//                     </p>
//                 )}

//                 <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
//                     {product.mrp > product.minPrice && (
//                         <span className="text-[11px] text-gray-400 line-through">
//                             ₹{product.mrp?.toLocaleString("en-IN")}
//                         </span>
//                     )}
//                     <span className="text-[13px] font-bold text-gray-900">
//                         ₹{(product.minPrice ?? product.mrp)?.toLocaleString("en-IN")}
//                     </span>
//                     {discount > 0 && (
//                         <span className="text-[11px] font-bold text-[#ee7361]">
//                             {discount}% OFF
//                         </span>
//                     )}
//                 </div>

//                 {primaryColour && (
//                     <div className="flex items-center gap-1.5">
//                         <span
//                             className="w-3 h-3 rounded-full border border-gray-200 shrink-0"
//                             style={{ backgroundColor: primaryColour.toLowerCase() }}
//                         />
//                         <span className="text-[10px] text-gray-500">{primaryColour}</span>
//                         {product.availableColours?.length > 1 && (
//                             <span className="text-[10px] text-gray-400">
//                                 +{product.availableColours.length - 1}
//                             </span>
//                         )}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// // ── Skeleton ──────────────────────────────────────────────────────────
// const SkeletonCard = () => (
//     <div className="animate-pulse">
//         <div className="bg-gray-200 rounded-sm" style={{ aspectRatio: "3/4" }} />
//         <div className="pt-3 flex flex-col gap-2">
//             <div className="h-2.5 bg-gray-200 rounded w-1/3" />
//             <div className="h-3.5 bg-gray-200 rounded w-4/5" />
//             <div className="h-3   bg-gray-200 rounded w-2/5" />
//         </div>
//     </div>
// );

// // ── Main Page ─────────────────────────────────────────────────────────
// const SearchPage = () => {
//     const [searchParams] = useSearchParams();
//     const q = searchParams.get("q") || "";
//     const [sortBy, setSortBy] = useState("relevance");
//     const [activeFilters, setActiveFilters] = useState({});
//     const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

//     const { data, isLoading, isFetching, error } = useSearchProductsQuery(q, {
//         skip: !q.trim(),
//     });

//     const rawProducts = data?.data || [];
//     const loading = isLoading || isFetching;

//     // Client sort
//     const sorted = [...rawProducts].sort((a, b) => {
//         if (sortBy === "price_asc") return (a.minPrice ?? 0) - (b.minPrice ?? 0);
//         if (sortBy === "price_desc") return (b.minPrice ?? 0) - (a.minPrice ?? 0);
//         if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
//         return 0;
//     });

//     const totalActiveFilters = Object.values(activeFilters)
//         .reduce((acc, arr) => acc + arr.length, 0);

//     const toggleFilter = (key, val) => {
//         setActiveFilters(prev => {
//             const curr = prev[key] || [];
//             return {
//                 ...prev,
//                 [key]: curr.includes(val) ? curr.filter(v => v !== val) : [...curr, val],
//             };
//         });
//     };

//     const clearGroup = (key) => {
//         setActiveFilters(prev => ({ ...prev, [key]: [] }));
//     };

//     const clearAll = () => setActiveFilters({});

//     // ── Sidebar JSX ──
//     const SidebarContent = () => (
//         <div className="w-full">
//             {/* Sidebar header */}
//             <div className="flex items-center justify-between mb-2 pb-3 border-b border-gray-100">
//                 <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-gray-900">
//                     Filters
//                 </span>
//                 {totalActiveFilters > 0 && (
//                     <button
//                         onClick={clearAll}
//                         className="text-[11px] font-bold text-[#ee7361] bg-transparent border-none
//               cursor-pointer p-0 hover:underline"
//                     >
//                         Clear all ({totalActiveFilters})
//                     </button>
//                 )}
//             </div>

//             {/* Active filter chips */}
//             {totalActiveFilters > 0 && (
//                 <div className="flex flex-wrap gap-1.5 mb-3">
//                     {Object.entries(activeFilters).map(([key, vals]) =>
//                         vals.map(val => (
//                             <span
//                                 key={`${key}-${val}`}
//                                 className="flex items-center gap-1 bg-[#fff5f3] border border-[#ee7361]/30
//                   text-[#ee7361] text-[10px] font-medium px-2 py-1 rounded-sm"
//                             >
//                                 {val}
//                                 <button
//                                     onClick={() => toggleFilter(key, val)}
//                                     className="bg-transparent border-none cursor-pointer p-0 text-[#ee7361]
//                     hover:text-red-600 leading-none text-[12px]"
//                                 >
//                                     ×
//                                 </button>
//                             </span>
//                         ))
//                     )}
//                 </div>
//             )}

//             {/* Filter groups */}
//             {FILTER_GROUPS.map(group => (
//                 <FilterGroup
//                     key={group.key}
//                     group={group}
//                     selected={activeFilters[group.key] || []}
//                     onToggle={(val) => toggleFilter(group.key, val)}
//                     onClear={() => clearGroup(group.key)}
//                 />
//             ))}
//         </div>
//     );

//     return (
//         <div className="min-h-screen bg-white">

//             {/* ── Page title ── */}
//             <div className="text-center pt-8 pb-6 border-b border-gray-100">
//                 <h1
//                     className="m-0 uppercase tracking-[0.18em]"
//                     style={{
//                         fontFamily: "Georgia, 'Times New Roman', serif",
//                         fontSize: "clamp(16px, 2.5vw, 28px)",
//                         fontWeight: 400,
//                         color: "#aaa",
//                     }}
//                 >
//                     {q ? (
//                         <>
//                             Results for{" "}
//                             <span style={{ color: "#111", fontWeight: 700 }}>
//                                 {q.toUpperCase()}
//                             </span>
//                         </>
//                     ) : "Search Products"}
//                 </h1>
//                 {!loading && sorted.length > 0 && (
//                     <p className="text-[12px] text-gray-400 m-0 mt-1">
//                         {sorted.length.toLocaleString("en-IN")} items found
//                     </p>
//                 )}
//             </div>

//             {/* ── Body: sidebar + results ── */}
//             <div className="max-w-[1400px] mx-auto flex">

//                 {/* ═══════════ LEFT SIDEBAR (desktop) ═══════════ */}
//                 <aside
//                     className="hidden lg:block shrink-0 border-r border-gray-100 overflow-y-auto"
//                     style={{
//                         width: 240,
//                         minHeight: "calc(100vh - 120px)",
//                         position: "sticky",
//                         top: 58,
//                         maxHeight: "calc(100vh - 58px)",
//                     }}
//                 >
//                     <div className="px-5 py-5">
//                         <SidebarContent />
//                     </div>
//                 </aside>

//                 {/* ═══════════ RIGHT: toolbar + grid ═══════════ */}
//                 <main className="flex-1 min-w-0 px-5 lg:px-6 py-5">

//                     {/* Toolbar */}
//                     <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100 gap-3">

//                         {/* Mobile: filter button */}
//                         <button
//                             onClick={() => setMobileFilterOpen(true)}
//                             className="lg:hidden flex items-center gap-2 text-[12px] font-bold uppercase
//                 tracking-wide text-gray-700 border border-gray-300 rounded-sm px-3 py-2
//                 cursor-pointer bg-white hover:border-gray-600 transition-colors"
//                         >
//                             <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
//                                 stroke="currentColor" strokeWidth="2">
//                                 <line x1="4" y1="6" x2="20" y2="6" />
//                                 <line x1="8" y1="12" x2="16" y2="12" />
//                                 <line x1="11" y1="18" x2="13" y2="18" />
//                             </svg>
//                             Filters
//                             {totalActiveFilters > 0 && (
//                                 <span className="bg-[#ee7361] text-white text-[9px] rounded-full
//                   w-4 h-4 flex items-center justify-center font-bold">
//                                     {totalActiveFilters}
//                                 </span>
//                             )}
//                         </button>

//                         {/* Desktop: active filter chips */}
//                         <div className="hidden lg:flex items-center gap-2 flex-wrap flex-1">
//                             {totalActiveFilters === 0 ? (
//                                 <span className="text-[12px] text-gray-400">No filters applied</span>
//                             ) : (
//                                 <>
//                                     {Object.entries(activeFilters).map(([key, vals]) =>
//                                         vals.map(val => (
//                                             <span
//                                                 key={`${key}-${val}`}
//                                                 className="flex items-center gap-1 bg-[#fff5f3] border border-[#ee7361]/30
//                           text-[#ee7361] text-[10px] font-medium px-2 py-1 rounded-sm"
//                                             >
//                                                 {val}
//                                                 <button
//                                                     onClick={() => toggleFilter(key, val)}
//                                                     className="bg-transparent border-none cursor-pointer p-0
//                             text-[#ee7361] hover:text-red-600 text-[12px] leading-none"
//                                                 >
//                                                     ×
//                                                 </button>
//                                             </span>
//                                         ))
//                                     )}
//                                     <button
//                                         onClick={clearAll}
//                                         className="text-[10px] font-bold text-gray-400 hover:text-[#ee7361]
//                       bg-transparent border-none cursor-pointer p-0 ml-1 transition-colors"
//                                     >
//                                         Clear all
//                                     </button>
//                                 </>
//                             )}
//                         </div>

//                         {/* Sort */}
//                         <div className="ml-auto shrink-0">
//                             <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
//                         </div>
//                     </div>

//                     {/* No query */}
//                     {!q && (
//                         <div className="flex flex-col items-center justify-center py-40 text-center gap-4">
//                             <svg className="text-gray-200" width="56" height="56" viewBox="0 0 24 24"
//                                 fill="none" stroke="currentColor" strokeWidth="1">
//                                 <circle cx="11" cy="11" r="8" />
//                                 <line x1="21" y1="21" x2="16.65" y2="16.65" />
//                             </svg>
//                             <p className="text-[16px] text-gray-400 tracking-[0.12em] uppercase m-0"
//                                 style={{ fontFamily: "Georgia, serif" }}>
//                                 What are you looking for?
//                             </p>
//                         </div>
//                     )}

//                     {/* Loading */}
//                     {loading && q && (
//                         <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
//                             {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
//                         </div>
//                     )}

//                     {/* Error */}
//                     {error && !loading && (
//                         <div className="flex flex-col items-center py-32 text-center gap-4">
//                             <p className="text-[14px] text-gray-500 font-medium m-0">
//                                 Something went wrong
//                             </p>
//                             <button
//                                 onClick={() => window.location.reload()}
//                                 className="px-5 py-2 text-[11px] font-bold uppercase tracking-widest
//                   border border-[#ee7361] text-[#ee7361] rounded bg-transparent
//                   cursor-pointer hover:bg-[#ee7361] hover:text-white transition-all"
//                             >
//                                 Retry
//                             </button>
//                         </div>
//                     )}

//                     {/* No results */}
//                     {!loading && !error && q && sorted.length === 0 && (
//                         <div className="flex flex-col items-center py-36 text-center gap-3">
//                             <svg className="text-gray-200 mb-2" width="52" height="52"
//                                 viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
//                                 <circle cx="11" cy="11" r="8" />
//                                 <line x1="8" y1="11" x2="14" y2="11" />
//                                 <line x1="21" y1="21" x2="16.65" y2="16.65" />
//                             </svg>
//                             <p className="text-[18px] text-gray-700 m-0"
//                                 style={{ fontFamily: "Georgia, serif" }}>
//                                 No results for <em>"{q}"</em>
//                             </p>
//                             <p className="text-[12px] text-gray-400 m-0 max-w-xs leading-relaxed">
//                                 Check your spelling or try a broader search term
//                             </p>
//                             <Link to="/"
//                                 className="mt-3 px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest
//                   bg-gray-900 text-white no-underline rounded
//                   hover:bg-[#ee7361] transition-colors">
//                                 Browse All
//                             </Link>
//                         </div>
//                     )}

//                     {/* Grid */}
//                     {!loading && !error && sorted.length > 0 && (
//                         <>
//                             <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
//                                 {sorted.map(product => (
//                                     <SearchProductCard key={product._id} product={product} />
//                                 ))}
//                             </div>
//                             <p className="text-center text-[11px] text-gray-300 tracking-[0.2em]
//                 uppercase mt-14 pb-6">
//                                 — {sorted.length} results for "{q}" —
//                             </p>
//                         </>
//                     )}
//                 </main>
//             </div>

//             {/* ═══════════ MOBILE FILTER DRAWER ═══════════ */}
//             {mobileFilterOpen && (
//                 <>
//                     {/* Backdrop */}
//                     <div
//                         className="fixed inset-0 bg-black/40 z-[99998]"
//                         onClick={() => setMobileFilterOpen(false)}
//                     />
//                     {/* Drawer */}
//                     <div
//                         className="fixed left-0 top-0 bottom-0 bg-white z-[99999] overflow-y-auto
//               shadow-2xl"
//                         style={{ width: "min(320px, 85vw)" }}
//                     >
//                         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
//                             <span className="text-[13px] font-bold uppercase tracking-widest text-gray-900">
//                                 Filters {totalActiveFilters > 0 && `(${totalActiveFilters})`}
//                             </span>
//                             <button
//                                 onClick={() => setMobileFilterOpen(false)}
//                                 className="bg-transparent border-none cursor-pointer text-gray-500
//                   hover:text-gray-900 text-xl leading-none p-0"
//                             >
//                                 ×
//                             </button>
//                         </div>
//                         <div className="px-5 py-4">
//                             <SidebarContent />
//                         </div>
//                         <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-3">
//                             <button
//                                 onClick={() => setMobileFilterOpen(false)}
//                                 className="w-full py-3 text-[12px] font-bold uppercase tracking-widest
//                   bg-[#ee7361] text-white rounded cursor-pointer border-none
//                   hover:bg-[#e5614f] transition-colors"
//                             >
//                                 View {sorted.length} Results
//                             </button>
//                         </div>
//                     </div>
//                 </>
//             )}
//         </div>
//     );
// };

// export default SearchPage;

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useSearchProductsQuery } from "../../components/sections/categroryapisice";

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
const BRAND = "#ee7361";
const BRAND_LIGHT = "#fff5f3";
const BRAND_BORDER = "rgba(238,115,97,0.25)";

const FILTER_GROUPS = [
    {
        label: "Category", key: "category",
        options: ["Shirts", "T-Shirts", "Jeans", "Jackets", "Shorts", "Hoodies", "Blazers", "Track Pants", "Kurtas", "Dresses"],
    },
    {
        label: "Price Range", key: "price",
        options: ["Under ₹500", "₹500 – ₹1,000", "₹1,000 – ₹2,000", "₹2,000 – ₹5,000", "Above ₹5,000"],
    },
    {
        label: "Sizes", key: "sizes",
        options: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    },
    {
        label: "Color", key: "color",
        options: ["White", "Black", "Navy", "Blue", "Green", "Red", "Grey", "Brown", "Beige", "Olive"],
    },
    {
        label: "Fit", key: "fit",
        options: ["Regular", "Slim", "Relaxed", "Oversized", "Skinny"],
    },
    {
        label: "Sleeves", key: "sleeves",
        options: ["Full Sleeve", "Half Sleeve", "Sleeveless", "3/4 Sleeve"],
    },
    {
        label: "Pattern", key: "pattern",
        options: ["Solid", "Striped", "Checked", "Printed", "Textured", "Embroidered"],
    },
    {
        label: "Discount", key: "discount",
        options: ["10% and above", "20% and above", "30% and above", "40% and above", "50% and above"],
    },
    {
        label: "Occasion", key: "occasion",
        options: ["Casual", "Formal", "Party", "Sports", "Ethnic", "Wedding"],
    },
];

const SORT_OPTIONS = [
    { label: "Relevance", value: "relevance" },
    { label: "Price: Low → High", value: "price_asc" },
    { label: "Price: High → Low", value: "price_desc" },
    { label: "Newest First", value: "newest" },
    { label: "Discount", value: "discount" },
];

const COLOR_HEX = {
    white: "#ffffff", black: "#111111", navy: "#1a237e", blue: "#1565c0",
    green: "#2e7d32", red: "#c62828", grey: "#757575", gray: "#757575",
    brown: "#4e342e", beige: "#d7ccc8", olive: "#827717",
};

// Price range → [min, max] (null = no limit)
const PRICE_RANGES = {
    "Under ₹500": [0, 500],
    "₹500 – ₹1,000": [500, 1000],
    "₹1,000 – ₹2,000": [1000, 2000],
    "₹2,000 – ₹5,000": [2000, 5000],
    "Above ₹5,000": [5000, null],
};

// ─────────────────────────────────────────────────────────────────────────────
// HOOK: click outside
// ─────────────────────────────────────────────────────────────────────────────
const useClickOutside = (ref, handler) => {
    useEffect(() => {
        const fn = (e) => { if (!ref.current || ref.current.contains(e.target)) return; handler(); };
        document.addEventListener("mousedown", fn);
        return () => document.removeEventListener("mousedown", fn);
    }, [ref, handler]);
};

// ─────────────────────────────────────────────────────────────────────────────
// CLIENT-SIDE FILTER LOGIC
// ─────────────────────────────────────────────────────────────────────────────
const applyFilters = (products, filters) => {
    return products.filter((p) => {
        // Category
        if (filters.category?.length) {
            const cat = (p.subCategory || p.category || "").toLowerCase();
            if (!filters.category.some(c => cat.includes(c.toLowerCase()))) return false;
        }

        // Price
        if (filters.price?.length) {
            const price = p.minPrice ?? p.mrp ?? 0;
            const inAny = filters.price.some(label => {
                const [mn, mx] = PRICE_RANGES[label] || [0, null];
                return price >= mn && (mx === null || price <= mx);
            });
            if (!inAny) return false;
        }

        // Sizes
        if (filters.sizes?.length) {
            const avail = (p.availableSizes || []).map(s => s.toLowerCase());
            if (!filters.sizes.some(s => avail.includes(s.toLowerCase()))) return false;
        }

        // Color
        if (filters.color?.length) {
            const colors = (p.availableColours || []).map(c => c.toLowerCase());
            if (!filters.color.some(c => colors.includes(c.toLowerCase()))) return false;
        }

        // Fit
        if (filters.fit?.length) {
            const fit = (p.fit || "").toLowerCase();
            if (!filters.fit.some(f => fit.includes(f.toLowerCase()))) return false;
        }

        // Sleeves
        if (filters.sleeves?.length) {
            const sleeve = (p.sleeveType || p.sleeve || "").toLowerCase();
            if (!filters.sleeves.some(s => sleeve.includes(s.toLowerCase()))) return false;
        }

        // Pattern
        if (filters.pattern?.length) {
            const pattern = (p.pattern || "").toLowerCase();
            if (!filters.pattern.some(pt => pattern.includes(pt.toLowerCase()))) return false;
        }

        // Discount
        if (filters.discount?.length) {
            const disc = p.mrp && p.minPrice
                ? Math.round(((p.mrp - p.minPrice) / p.mrp) * 100)
                : 0;
            const minDisc = Math.max(
                ...filters.discount.map(d => parseInt(d))
            );
            if (disc < minDisc) return false;
        }

        // Occasion
        if (filters.occasion?.length) {
            const occ = (p.occasion || p.tags?.join(" ") || "").toLowerCase();
            if (!filters.occasion.some(o => occ.includes(o.toLowerCase()))) return false;
        }

        return true;
    });
};

const sortProducts = (products, sortBy) => {
    const arr = [...products];
    switch (sortBy) {
        case "price_asc": return arr.sort((a, b) => (a.minPrice ?? 0) - (b.minPrice ?? 0));
        case "price_desc": return arr.sort((a, b) => (b.minPrice ?? 0) - (a.minPrice ?? 0));
        case "newest": return arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        case "discount": return arr.sort((a, b) => {
            const da = a.mrp && a.minPrice ? ((a.mrp - a.minPrice) / a.mrp) * 100 : 0;
            const db = b.mrp && b.minPrice ? ((b.mrp - b.minPrice) / b.mrp) * 100 : 0;
            return db - da;
        });
        default: return arr;
    }
};

// ─────────────────────────────────────────────────────────────────────────────
// FILTER GROUP
// ─────────────────────────────────────────────────────────────────────────────
const FilterGroup = ({ group, selected, onToggle, onClear }) => {
    const [open, setOpen] = useState(true);
    const count = selected.length;

    return (
        <div style={{ borderBottom: "1px solid #f0f0f0", paddingBottom: 12, marginBottom: 4 }}>
            <button
                onClick={() => setOpen(v => !v)}
                style={{
                    width: "100%", display: "flex", alignItems: "center",
                    justifyContent: "space-between", background: "none", border: "none",
                    cursor: "pointer", padding: "10px 0 6px", gap: 8,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{
                        fontSize: 10, fontWeight: 800, letterSpacing: "0.12em",
                        textTransform: "uppercase", color: "#222",
                    }}>
                        {group.label}
                    </span>
                    {count > 0 && (
                        <span style={{
                            background: BRAND, color: "#fff", fontSize: 9, fontWeight: 700,
                            borderRadius: 99, width: 16, height: 16,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            {count}
                        </span>
                    )}
                </div>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
                    stroke="#bbb" strokeWidth="2.5"
                    style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform .2s", flexShrink: 0 }}>
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {open && (
                <div style={{ paddingBottom: 4 }}>
                    {/* Color swatches */}
                    {group.key === "color" ? (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 6 }}>
                            {group.options.map(opt => {
                                const hex = COLOR_HEX[opt.toLowerCase()] || "#ccc";
                                const on = selected.includes(opt);
                                return (
                                    <button key={opt} onClick={() => onToggle(opt)} title={opt}
                                        style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                        <span style={{
                                            width: 22, height: 22, borderRadius: "50%",
                                            background: hex,
                                            border: on ? `2px solid ${BRAND}` : "2px solid #e0e0e0",
                                            boxShadow: on ? `0 0 0 3px ${BRAND_BORDER}` : "none",
                                            outline: opt.toLowerCase() === "white" ? "1px solid #e0e0e0" : "none",
                                            transition: "all .15s",
                                            display: "block",
                                        }} />
                                        <span style={{ fontSize: 9, color: on ? BRAND : "#aaa", fontWeight: on ? 700 : 500 }}>{opt}</span>
                                    </button>
                                );
                            })}
                        </div>

                        /* Size chips */
                    ) : group.key === "sizes" ? (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, paddingTop: 6 }}>
                            {group.options.map(opt => {
                                const on = selected.includes(opt);
                                return (
                                    <button key={opt} onClick={() => onToggle(opt)}
                                        style={{
                                            fontSize: 11, fontWeight: 700, padding: "5px 10px",
                                            border: on ? `1.5px solid ${BRAND}` : "1.5px solid #e8e8e8",
                                            borderRadius: 4, cursor: "pointer", transition: "all .15s",
                                            background: on ? BRAND_LIGHT : "#fff",
                                            color: on ? BRAND : "#555",
                                        }}>
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>

                        /* Checkbox list */
                    ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                            {group.options.map(opt => {
                                const on = selected.includes(opt);
                                return (
                                    <label key={opt}
                                        style={{
                                            display: "flex", alignItems: "center", gap: 10,
                                            padding: "6px 2px", cursor: "pointer",
                                        }}
                                        onClick={() => onToggle(opt)}
                                    >
                                        <span style={{
                                            width: 15, height: 15, borderRadius: 3, flexShrink: 0,
                                            border: on ? `1.5px solid ${BRAND}` : "1.5px solid #d0d0d0",
                                            background: on ? BRAND : "#fff",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            transition: "all .15s",
                                        }}>
                                            {on && (
                                                <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
                                                    stroke="#fff" strokeWidth="3.5" strokeLinecap="round">
                                                    <path d="M20 6L9 17l-5-5" />
                                                </svg>
                                            )}
                                        </span>
                                        <span style={{
                                            fontSize: 12, fontWeight: on ? 600 : 400,
                                            color: on ? BRAND : "#555",
                                            transition: "color .15s", userSelect: "none",
                                        }}>
                                            {opt}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    )}

                    {count > 0 && (
                        <button onClick={onClear}
                            style={{
                                marginTop: 8, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
                                textTransform: "uppercase", color: "#bbb", background: "none",
                                border: "none", cursor: "pointer", padding: 0,
                                transition: "color .15s",
                            }}
                            onMouseEnter={e => e.target.style.color = BRAND}
                            onMouseLeave={e => e.target.style.color = "#bbb"}
                        >
                            Clear {group.label}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// SORT DROPDOWN
// ─────────────────────────────────────────────────────────────────────────────
const SortDropdown = ({ sortBy, setSortBy }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useClickOutside(ref, () => setOpen(false));
    const selected = SORT_OPTIONS.find(o => o.value === sortBy);

    return (
        <div ref={ref} style={{ position: "relative" }}>
            <button onClick={() => setOpen(v => !v)}
                style={{
                    display: "flex", alignItems: "center", gap: 8,
                    fontSize: 12, fontWeight: 500, color: "#444",
                    background: "#fff", border: "1.5px solid #e8e8e8",
                    borderRadius: 6, padding: "8px 14px", cursor: "pointer",
                    whiteSpace: "nowrap", transition: "border-color .15s",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#aaa"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#e8e8e8"}
            >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M7 12h10M11 18h2" />
                </svg>
                <span style={{ color: "#aaa" }}>Sort:</span>
                <span style={{ fontWeight: 700, color: "#111" }}>{selected?.label}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2.5"
                    style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {open && (
                <div style={{
                    position: "absolute", right: 0, top: "calc(100% + 6px)",
                    background: "#fff", border: "1.5px solid #ebebeb",
                    borderRadius: 8, boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                    overflow: "hidden", minWidth: 210, zIndex: 99999,
                }}>
                    {SORT_OPTIONS.map(opt => (
                        <button key={opt.value}
                            onClick={() => { setSortBy(opt.value); setOpen(false); }}
                            style={{
                                width: "100%", textAlign: "left", padding: "11px 16px",
                                fontSize: 12, fontWeight: sortBy === opt.value ? 700 : 500,
                                background: sortBy === opt.value ? BRAND_LIGHT : "#fff",
                                color: sortBy === opt.value ? BRAND : "#444",
                                border: "none", cursor: "pointer", display: "flex",
                                alignItems: "center", justifyContent: "space-between",
                                transition: "background .1s",
                            }}
                            onMouseEnter={e => { if (sortBy !== opt.value) e.currentTarget.style.background = "#fafafa"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = sortBy === opt.value ? BRAND_LIGHT : "#fff"; }}
                        >
                            {opt.label}
                            {sortBy === opt.value && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={BRAND} strokeWidth="2.5">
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

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT CARD
// ─────────────────────────────────────────────────────────────────────────────
const ProductCard = ({ product }) => {
    const [wished, setWished] = useState(false);
    const [showSizes, setShowSizes] = useState(false);
    const [hovered, setHovered] = useState(false);

    const imgs = [...(product.images || [])].sort((a, b) =>
        a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
    );
    const img1 = imgs[0]?.url || "";
    const img2 = imgs[1]?.url || "";

    const disc = product.mrp && product.minPrice
        ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
        : 0;
    const mainColor = product.availableColours?.[0] || "";

    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Image container */}
            <div
                style={{ position: "relative", overflow: "hidden", background: "#f7f5f2", aspectRatio: "3/4", borderRadius: 6 }}
                onMouseEnter={() => { setHovered(true); setShowSizes(true); }}
                onMouseLeave={() => { setHovered(false); setShowSizes(false); }}
            >
                <Link to={`/product/${product.slug || product._id}`}>
                    <img
                        src={hovered && img2 ? img2 : img1}
                        alt={product.name}
                        style={{
                            width: "100%", height: "100%", objectFit: "cover", objectPosition: "top",
                            transform: hovered ? "scale(1.04)" : "scale(1)",
                            transition: "transform .5s cubic-bezier(.25,.46,.45,.94)",
                            display: "block",
                        }}
                    />
                </Link>

                {/* Wishlist */}
                <button
                    onClick={() => setWished(v => !v)}
                    style={{
                        position: "absolute", top: 10, right: 10,
                        background: "#fff", border: "none", borderRadius: "50%",
                        width: 32, height: 32, display: "flex", alignItems: "center",
                        justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
                        transition: "transform .15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24"
                        fill={wished ? BRAND : "none"}
                        stroke={wished ? BRAND : "#aaa"}
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>

                {/* Discount badge */}
                {disc > 0 && (
                    <div style={{
                        position: "absolute", top: 10, left: 10,
                        background: "#fff", border: `1px solid ${BRAND_BORDER}`,
                        color: BRAND, fontSize: 9, fontWeight: 800,
                        padding: "3px 7px", borderRadius: 3, letterSpacing: "0.05em",
                    }}>
                        {disc}% OFF
                    </div>
                )}

                {/* Sizes hover */}
                {product.availableSizes?.length > 0 && (
                    <div style={{
                        position: "absolute", bottom: 0, left: 0, right: 0,
                        background: "rgba(255,255,255,0.97)",
                        borderTop: "1px solid #f0f0f0",
                        padding: "10px 12px",
                        transform: showSizes ? "translateY(0)" : "translateY(100%)",
                        opacity: showSizes ? 1 : 0,
                        transition: "transform .22s ease, opacity .22s ease",
                    }}>
                        <p style={{ fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "#bbb", margin: "0 0 5px", fontWeight: 700 }}>
                            Sizes
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
                            {product.availableSizes.map(s => (
                                <span key={s} style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>{s}</span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Info */}
            <div style={{ paddingTop: 12, paddingBottom: 16 }}>
                <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: BRAND, margin: "0 0 2px" }}>
                    {product.brand}
                </p>
                <p style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#bbb", margin: "0 0 5px" }}>
                    {product.subCategory || product.category}
                </p>

                <Link to={`/product/${product.slug || product._id}`} style={{ textDecoration: "none" }}>
                    <p style={{
                        fontSize: 12, fontWeight: 500, color: "#222", margin: "0 0 5px",
                        lineHeight: 1.45, display: "-webkit-box",
                        WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                        transition: "color .15s",
                    }}
                        onMouseEnter={e => e.currentTarget.style.color = BRAND}
                        onMouseLeave={e => e.currentTarget.style.color = "#222"}
                    >
                        {product.name}
                    </p>
                </Link>

                {product.shortDescription && (
                    <p style={{
                        fontSize: 11, color: "#aaa", margin: "0 0 8px", lineHeight: 1.5,
                        display: "-webkit-box", WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical", overflow: "hidden",
                    }}>
                        {product.shortDescription}
                    </p>
                )}

                {/* Price row */}
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
                    {product.mrp > product.minPrice && (
                        <span style={{ fontSize: 11, color: "#bbb", textDecoration: "line-through" }}>
                            ₹{product.mrp?.toLocaleString("en-IN")}
                        </span>
                    )}
                    <span style={{ fontSize: 14, fontWeight: 800, color: "#111" }}>
                        ₹{(product.minPrice ?? product.mrp)?.toLocaleString("en-IN")}
                    </span>
                    {disc > 0 && (
                        <span style={{ fontSize: 10, fontWeight: 700, color: BRAND }}>{disc}% off</span>
                    )}
                </div>

                {/* Colour dots */}
                {mainColor && (
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{
                            width: 12, height: 12, borderRadius: "50%",
                            background: mainColor.toLowerCase(),
                            border: "1px solid #e0e0e0", flexShrink: 0,
                        }} />
                        <span style={{ fontSize: 10, color: "#999" }}>{mainColor}</span>
                        {product.availableColours?.length > 1 && (
                            <span style={{ fontSize: 10, color: "#ccc" }}>
                                +{product.availableColours.length - 1}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// SKELETON
// ─────────────────────────────────────────────────────────────────────────────
const Skeleton = () => (
    <div>
        <div style={{
            background: "#f0f0f0", borderRadius: 6, aspectRatio: "3/4",
            animation: "pulse 1.5s ease-in-out infinite"
        }} />
        <div style={{ paddingTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ height: 10, background: "#f0f0f0", borderRadius: 4, width: "40%", animation: "pulse 1.5s ease-in-out infinite" }} />
            <div style={{ height: 12, background: "#f0f0f0", borderRadius: 4, width: "80%", animation: "pulse 1.5s ease-in-out infinite" }} />
            <div style={{ height: 10, background: "#f0f0f0", borderRadius: 4, width: "35%", animation: "pulse 1.5s ease-in-out infinite" }} />
        </div>
    </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR CONTENT
// ─────────────────────────────────────────────────────────────────────────────
const SidebarContent = ({ activeFilters, toggleFilter, clearGroup, clearAll, totalActive }) => (
    <div>
        <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            paddingBottom: 14, marginBottom: 4, borderBottom: "2px solid #f0f0f0",
        }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "#111" }}>
                Filters
            </span>
            {totalActive > 0 && (
                <button onClick={clearAll}
                    style={{
                        fontSize: 10, fontWeight: 700, color: BRAND, background: "none",
                        border: "none", cursor: "pointer", padding: 0, letterSpacing: "0.06em",
                    }}>
                    Clear all ({totalActive})
                </button>
            )}
        </div>

        {/* Active chips */}
        {totalActive > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                {Object.entries(activeFilters).map(([key, vals]) =>
                    vals.map(val => (
                        <span key={`${key}-${val}`} style={{
                            display: "flex", alignItems: "center", gap: 5,
                            background: BRAND_LIGHT, border: `1px solid ${BRAND_BORDER}`,
                            color: BRAND, fontSize: 10, fontWeight: 600,
                            padding: "4px 8px", borderRadius: 4,
                        }}>
                            {val}
                            <button onClick={() => toggleFilter(key, val)}
                                style={{ background: "none", border: "none", cursor: "pointer", padding: 0, color: BRAND, fontSize: 13, lineHeight: 1, display: "flex" }}>
                                ×
                            </button>
                        </span>
                    ))
                )}
            </div>
        )}

        {FILTER_GROUPS.map(group => (
            <FilterGroup
                key={group.key}
                group={group}
                selected={activeFilters[group.key] || []}
                onToggle={val => toggleFilter(group.key, val)}
                onClear={() => clearGroup(group.key)}
            />
        ))}
    </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const q = searchParams.get("q") || "";
    const [sortBy, setSortBy] = useState("relevance");
    const [activeFilters, setActiveFilters] = useState({});
    const [mobileOpen, setMobileOpen] = useState(false);

    const { data, isLoading, isFetching, error } = useSearchProductsQuery(q, { skip: !q.trim() });
    const rawProducts = data?.data || [];
    const loading = isLoading || isFetching;

    const toggleFilter = useCallback((key, val) => {
        setActiveFilters(prev => {
            const curr = prev[key] || [];
            return { ...prev, [key]: curr.includes(val) ? curr.filter(v => v !== val) : [...curr, val] };
        });
    }, []);

    const clearGroup = useCallback((key) => {
        setActiveFilters(prev => ({ ...prev, [key]: [] }));
    }, []);

    const clearAll = useCallback(() => setActiveFilters({}), []);

    const totalActive = useMemo(() =>
        Object.values(activeFilters).reduce((acc, a) => acc + a.length, 0),
        [activeFilters]
    );

    // Apply client-side filters → then sort
    const finalProducts = useMemo(() => {
        const filtered = applyFilters(rawProducts, activeFilters);
        return sortProducts(filtered, sortBy);
    }, [rawProducts, activeFilters, sortBy]);

    return (
        <div style={{ minHeight: "100vh", background: "#fff", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.45} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #fafafa; }
        ::-webkit-scrollbar-thumb { background: #e0e0e0; border-radius: 99px; }
      `}</style>

            {/* ── Page title ── */}
            <div style={{
                textAlign: "center", padding: "36px 24px 28px",
                borderBottom: "1px solid #f0f0f0",
                background: "linear-gradient(180deg, #fafafa 0%, #fff 100%)",
            }}>
                <h1 style={{
                    margin: 0, fontSize: "clamp(15px, 2.2vw, 26px)", fontWeight: 300,
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    color: "#999", fontFamily: "Georgia, serif",
                }}>
                    {q ? (
                        <>Results for <strong style={{ color: "#111", fontWeight: 700 }}>{q.toUpperCase()}</strong></>
                    ) : "Search Products"}
                </h1>
                {!loading && finalProducts.length > 0 && (
                    <p style={{ fontSize: 11, color: "#bbb", margin: "8px 0 0", letterSpacing: "0.08em" }}>
                        {finalProducts.length.toLocaleString("en-IN")} items found
                        {totalActive > 0 && ` · ${rawProducts.length - finalProducts.length} filtered out`}
                    </p>
                )}
            </div>

            {/* ── Layout ── */}
            <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex" }}>

                {/* ═══ DESKTOP SIDEBAR ═══ */}
                <aside style={{
                    width: 248, flexShrink: 0,
                    borderRight: "1px solid #f0f0f0",
                    position: "sticky", top: 56,
                    height: "calc(100vh - 56px)",
                    overflowY: "auto",
                    display: window.innerWidth < 1024 ? "none" : "block",
                }}
                    className="hidden-mobile"
                >
                    <div style={{ padding: "20px 20px 40px" }}>
                        <SidebarContent
                            activeFilters={activeFilters}
                            toggleFilter={toggleFilter}
                            clearGroup={clearGroup}
                            clearAll={clearAll}
                            totalActive={totalActive}
                        />
                    </div>
                </aside>

                {/* ═══ MAIN CONTENT ═══ */}
                <main style={{ flex: 1, minWidth: 0, padding: "0 20px 48px" }}>

                    {/* ── Toolbar ── */}
                    <div style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "16px 0 16px", borderBottom: "1px solid #f0f0f0",
                        gap: 12, flexWrap: "wrap",
                        position: "sticky", top: 56, background: "#fff", zIndex: 100,
                    }}>
                        {/* Mobile filter btn */}
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="show-mobile"
                            style={{
                                display: "none",
                                alignItems: "center", gap: 8, fontSize: 11, fontWeight: 700,
                                letterSpacing: "0.08em", textTransform: "uppercase",
                                color: "#333", background: "#fff",
                                border: "1.5px solid #e8e8e8", borderRadius: 6,
                                padding: "8px 14px", cursor: "pointer",
                            }}
                        >
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
                            </svg>
                            Filters
                            {totalActive > 0 && (
                                <span style={{
                                    background: BRAND, color: "#fff", fontSize: 9, fontWeight: 800,
                                    borderRadius: 99, width: 16, height: 16,
                                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                                }}>
                                    {totalActive}
                                </span>
                            )}
                        </button>

                        {/* Desktop active chips */}
                        <div className="desktop-chips" style={{
                            display: "flex", alignItems: "center", gap: 8,
                            flexWrap: "wrap", flex: 1, minWidth: 0,
                        }}>
                            {totalActive === 0 ? (
                                <span style={{ fontSize: 11, color: "#ccc", letterSpacing: "0.05em" }}>No filters applied</span>
                            ) : (
                                Object.entries(activeFilters).map(([key, vals]) =>
                                    vals.map(val => (
                                        <span key={`${key}-${val}`} style={{
                                            display: "inline-flex", alignItems: "center", gap: 5,
                                            background: BRAND_LIGHT, border: `1px solid ${BRAND_BORDER}`,
                                            color: BRAND, fontSize: 10, fontWeight: 600,
                                            padding: "4px 9px", borderRadius: 4,
                                        }}>
                                            {val}
                                            <button onClick={() => toggleFilter(key, val)}
                                                style={{ background: "none", border: "none", cursor: "pointer", padding: 0, color: BRAND, fontSize: 14, lineHeight: 1 }}>
                                                ×
                                            </button>
                                        </span>
                                    ))
                                )
                            )}
                        </div>

                        {/* Sort */}
                        <div style={{ flexShrink: 0 }}>
                            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
                        </div>
                    </div>

                    {/* ── Empty query ── */}
                    {!q && (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 24px", gap: 16, textAlign: "center" }}>
                            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#e0e0e0" strokeWidth="1.2">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <p style={{ fontSize: 16, color: "#bbb", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "Georgia, serif", margin: 0 }}>
                                What are you looking for?
                            </p>
                        </div>
                    )}

                    {/* ── Loading skeleton ── */}
                    {loading && q && (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "16px 16px", paddingTop: 20 }}>
                            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)}
                        </div>
                    )}

                    {/* ── Error ── */}
                    {error && !loading && (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "100px 24px", gap: 16 }}>
                            <p style={{ fontSize: 14, color: "#888", margin: 0 }}>Something went wrong.</p>
                            <button onClick={() => window.location.reload()}
                                style={{
                                    padding: "10px 24px", fontSize: 11, fontWeight: 700,
                                    letterSpacing: "0.1em", textTransform: "uppercase",
                                    border: `1.5px solid ${BRAND}`, color: BRAND,
                                    borderRadius: 6, background: "#fff", cursor: "pointer",
                                    transition: "all .15s",
                                }}>
                                Retry
                            </button>
                        </div>
                    )}

                    {/* ── No results ── */}
                    {!loading && !error && q && finalProducts.length === 0 && (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "100px 24px", gap: 12, textAlign: "center" }}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="8" y1="11" x2="14" y2="11" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <p style={{ fontSize: 17, color: "#555", fontFamily: "Georgia, serif", margin: 0 }}>
                                No results for <em>"{q}"</em>
                            </p>
                            <p style={{ fontSize: 12, color: "#aaa", margin: 0, maxWidth: 300, lineHeight: 1.7 }}>
                                {totalActive > 0
                                    ? "Try removing some filters to see more results."
                                    : "Check your spelling or try a broader search term."
                                }
                            </p>
                            {totalActive > 0 && (
                                <button onClick={clearAll}
                                    style={{
                                        marginTop: 8, padding: "10px 24px", fontSize: 11, fontWeight: 700,
                                        letterSpacing: "0.1em", textTransform: "uppercase",
                                        background: BRAND, color: "#fff", border: "none",
                                        borderRadius: 6, cursor: "pointer",
                                    }}>
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    )}

                    {/* ── Product Grid ── */}
                    {!loading && !error && finalProducts.length > 0 && (
                        <>
                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                                gap: "20px 16px",
                                paddingTop: 20,
                            }}>
                                {finalProducts.map(product => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                            <p style={{
                                textAlign: "center", fontSize: 10, color: "#ccc",
                                letterSpacing: "0.24em", textTransform: "uppercase",
                                marginTop: 52, paddingBottom: 8,
                            }}>
                                — {finalProducts.length} results for "{q}" —
                            </p>
                        </>
                    )}
                </main>
            </div>

            {/* ═══ MOBILE FILTER DRAWER ═══ */}
            {mobileOpen && (
                <>
                    <div
                        onClick={() => setMobileOpen(false)}
                        style={{
                            position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
                            zIndex: 99998, backdropFilter: "blur(2px)",
                        }}
                    />
                    <div style={{
                        position: "fixed", left: 0, top: 0, bottom: 0,
                        background: "#fff", zIndex: 99999,
                        width: "min(320px, 86vw)",
                        overflowY: "auto", boxShadow: "4px 0 32px rgba(0,0,0,0.12)",
                    }}>
                        {/* Drawer header */}
                        <div style={{
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            padding: "16px 20px", borderBottom: "1px solid #f0f0f0",
                            position: "sticky", top: 0, background: "#fff", zIndex: 10,
                        }}>
                            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                                Filters {totalActive > 0 && `(${totalActive})`}
                            </span>
                            <button onClick={() => setMobileOpen(false)}
                                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#888", padding: 0, lineHeight: 1 }}>
                                ×
                            </button>
                        </div>

                        <div style={{ padding: "12px 20px 16px" }}>
                            <SidebarContent
                                activeFilters={activeFilters}
                                toggleFilter={toggleFilter}
                                clearGroup={clearGroup}
                                clearAll={clearAll}
                                totalActive={totalActive}
                            />
                        </div>

                        {/* Sticky apply button */}
                        <div style={{
                            position: "sticky", bottom: 0, background: "#fff",
                            borderTop: "1px solid #f0f0f0", padding: "12px 20px",
                        }}>
                            <button onClick={() => setMobileOpen(false)}
                                style={{
                                    width: "100%", padding: "14px", fontSize: 11, fontWeight: 800,
                                    letterSpacing: "0.1em", textTransform: "uppercase",
                                    background: BRAND, color: "#fff", border: "none",
                                    borderRadius: 8, cursor: "pointer",
                                }}>
                                View {finalProducts.length} Results
                            </button>
                        </div>
                    </div>
                </>
            )}

            {/* Responsive styles */}
            <style>{`
        @media (max-width: 1023px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
          .desktop-chips { display: none !important; }
        }
        @media (max-width: 639px) {
          main > div[style*="grid"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          main > div[style*="grid"] {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
        </div>
    );
};

export default SearchPage;