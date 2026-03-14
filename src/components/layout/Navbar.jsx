// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// import AccountDropdown from "./AccountDropdown";
// import { useGetCategroriesQuery, useSearchProductsQuery } from "../sections/categroryapisice";


// const Navbar = () => {
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [searchVal, setSearchVal] = useState("");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showAccount, setShowAccount] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);

//   const { data, isLoading, error } = useGetCategroriesQuery();
//   const { data: searchData } = useSearchProductsQuery(searchVal, {
//     skip: !searchVal
//   });

//   const { user, isAuthenticated } = useSelector((state) => state.auth);
//   const closeSearch = () => { setSearchOpen(false); setSearchVal(""); };

//   // ── Build category tree from API ──────────────────────────────────────
//   const allCategories = data?.data || [];

//   // Top-level categories (parent === null), sorted by sortOrder
//   const parentCategories = allCategories
//     .filter((cat) => cat.parent === null && cat.isActive)
//     .sort((a, b) => a.sortOrder - b.sortOrder);

//   // Get subcategories for a given parent name
//   const getSubCategories = (parentName) =>
//     allCategories
//       .filter((cat) => cat.parent === parentName && cat.isActive)
//       .sort((a, b) => a.sortOrder - b.sortOrder);

//   // Active mega menu subcategories
//   const activeSubCategories = activeMenu ? getSubCategories(activeMenu) : [];

//   // Active parent category object (for thumbnail)
//   const activeParentCat = parentCategories.find((c) => c.name === activeMenu);

//   return (
//     <header
//       className="bg-white border-b-2 border-[#ee7361] sticky top-0 z-50"
//       style={{ position: "sticky" }}
//       onMouseLeave={() => setActiveMenu(null)}
//     >
//       {/* ── Main bar ── */}
//       <div className="max-w-[1280px] mx-auto px-6 h-[58px] flex items-center justify-between gap-4">

//         {/* Brand */}
//         <Link to="/" className="text-2xl font-bold shrink-0 no-underline">
//           <span className="text-[#ef8f65] italic font-extrabold">vedas</span>
//           <span className="text-black font-semibold">trams</span>
//         </Link>

//         {/* Desktop nav */}
//         <ul className="hidden lg:flex items-center gap-6 list-none m-0 p-0 flex-1 justify-center">
//           {isLoading ? (
//             // Skeleton loaders while fetching
//             [1, 2, 3].map((i) => (
//               <li key={i}>
//                 <span className="inline-block w-14 h-4 bg-gray-200 rounded animate-pulse" />
//               </li>
//             ))
//           ) : (
//             parentCategories.map((cat) => (
//               <li key={cat._id} onMouseEnter={() => setActiveMenu(cat.name)}>
//                 <Link
//                   to={`/${cat.slug}`}
//                   className={`text-[13px] font-medium no-underline transition-colors duration-150 whitespace-nowrap
//                     ${activeMenu === cat.name ? "text-[#ee7361]" : "text-[#111] hover:text-[#ee7361]"}`}
//                 >
//                   {cat.name}
//                 </Link>
//               </li>
//             ))
//           )}
//         </ul>

//         {/* Right icons */}
//         <div className="flex items-center gap-3 shrink-0" onMouseEnter={() => setActiveMenu(null)}>

//           {/* Search */}
//           {searchOpen ? (
//             <div className="relative flex items-center">
//               <span className="absolute left-2.5 pointer-events-none flex">
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ee7361" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//                   <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
//                 </svg>
//               </span>
//               <input
//                 autoFocus
//                 type="text"
//                 placeholder="Start typing to search"
//                 value={searchVal}
//                 onChange={(e) => setSearchVal(e.target.value)}
//                 onKeyDown={(e) => e.key === "Escape" && closeSearch()}
//                 className="w-[200px] sm:w-[220px] h-[36px] border-[1.5px] border-[#ee7361] rounded
//                   pl-8 pr-8 text-[13px] text-[#111] outline-none bg-white placeholder-gray-300"
//               />
//               <button onClick={closeSearch}
//                 className="absolute right-2 text-gray-400 hover:text-[#ee7361] text-xl leading-none
//                   transition-colors bg-transparent border-none cursor-pointer">×</button>
//             </div>
//           ) : (
//             <button onClick={() => setSearchOpen(true)}
//               className="bg-transparent border-none cursor-pointer p-1 text-[#111] hover:text-[#ee7361] transition-colors flex items-center">
//               <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
//               </svg>
//             </button>
//           )}

//           {/* Account */}
//           <div className="relative"
//             onMouseEnter={() => setShowAccount(true)}
//             onMouseLeave={() => setShowAccount(false)}>
//             <button className="bg-transparent border-none cursor-pointer p-1 text-[#111] hover:text-[#ee7361] transition-colors flex items-center"
//               title={isAuthenticated ? "Profile" : "Account"}>
//               <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
//               </svg>
//             </button>
//             {showAccount && <AccountDropdown user={user} isAuthenticated={isAuthenticated} />}
//           </div>

//           {/* Wishlist */}
//           <Link to="/wishlist" className="hidden md:flex p-1 text-[#111] hover:text-[#ee7361] transition-colors items-center">
//             <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//             </svg>
//           </Link>

//           {/* Cart */}
//           <Link to="/cart" className="hidden md:flex relative p-1 text-[#111] hover:text-[#ee7361] transition-colors items-center">
//             <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
//             </svg>
//           </Link>

//           {/* Hamburger */}
//           <button className="lg:hidden bg-transparent border-none cursor-pointer p-1 text-[#111] flex flex-col gap-[5px]"
//             onClick={() => setMenuOpen((v) => !v)}>
//             <span className="block w-[22px] h-[2px] bg-current rounded" />
//             <span className="block w-[22px] h-[2px] bg-current rounded" />
//             <span className="block w-[22px] h-[2px] bg-current rounded" />
//           </button>
//         </div>
//       </div>

//       {/* ── MEGA MENU ── */}
//       {activeMenu && activeSubCategories.length > 0 && (
//         <div
//           className="absolute left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-gray-100 rounded-md z-[9999] flex"
//           style={{ top: "100%", width: 860 }}
//           onMouseEnter={() => setActiveMenu(activeMenu)}
//         >
//           {/* Left — subcategory links */}
//           <div className="py-6 px-6 flex flex-col border-r border-gray-100 min-w-[260px]">
//             <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 px-2">
//               Shop {activeMenu}
//             </p>
//             {activeSubCategories.map((sub) => (
//               <Link
//                 key={sub._id}
//                 to={`/${activeMenu.toLowerCase()}/${sub.slug}`}
//                 className="text-[13px] text-gray-700 no-underline py-[7px] px-2 rounded-sm
//                   hover:bg-[#fff5f3] hover:text-[#ee7361] transition-colors duration-150 font-medium"
//               >
//                 {sub.name}
//               </Link>
//             ))}
//           </div>

//           {/* Right — parent category banner + subcategory thumbnails */}
//           <div className="flex gap-5 p-6 items-start flex-1 justify-center flex-wrap">

//             {/* Parent category thumbnail (banner card) */}
//             {activeParentCat?.thumbnail && (
//               <Link
//                 to={`/${activeParentCat.slug}`}
//                 className="flex flex-col items-center group no-underline"
//               >
//                 <div className="overflow-hidden rounded w-[190px] h-[200px]">
//                   <img
//                     src={activeParentCat.thumbnail}
//                     alt={activeParentCat.name}
//                     className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
//                   />
//                 </div>
//                 <span className="mt-2 text-[11px] font-bold tracking-widest text-[#111]
//                   uppercase underline underline-offset-2 group-hover:text-[#ee7361] transition-colors duration-150">
//                   All {activeParentCat.name}
//                 </span>
//               </Link>
//             )}

//             {/* Subcategory thumbnails (show first 2 that have thumbnails) */}
//             {activeSubCategories
//               .filter((sub) => sub.thumbnail)
//               .slice(0, 2)
//               .map((sub) => (
//                 <Link
//                   key={sub._id}
//                   to={`/${activeMenu.toLowerCase()}/${sub.slug}`}
//                   className="flex flex-col items-center group no-underline"
//                 >
//                   <div className="overflow-hidden rounded w-[190px] h-[200px]">
//                     <img
//                       src={sub.thumbnail}
//                       alt={sub.name}
//                       className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
//                     />
//                   </div>
//                   <span className="mt-2 text-[11px] font-bold tracking-widest text-[#111]
//                     uppercase underline underline-offset-2 group-hover:text-[#ee7361] transition-colors duration-150">
//                     {sub.name}
//                   </span>
//                 </Link>
//               ))}
//           </div>
//         </div>
//       )}

//       {/* ── Mobile drawer ── */}
//       {menuOpen && (
//         <nav className="lg:hidden flex flex-col bg-white border-t border-gray-100 pb-4 max-h-[80vh] overflow-y-auto">
//           {parentCategories.map((cat) => {
//             const subs = getSubCategories(cat.name);
//             return (
//               <div key={cat._id}>
//                 {/* Parent link */}
//                 <Link
//                   to={`/${cat.slug}`}
//                   onClick={() => setMenuOpen(false)}
//                   className="px-6 py-3 text-[14px] font-bold text-[#111] no-underline
//                     border-b border-gray-100 flex items-center justify-between hover:text-[#ee7361] hover:bg-[#fff8f7] transition-colors"
//                 >
//                   {cat.name}
//                 </Link>

//                 {/* Subcategory links indented */}
//                 {subs.map((sub) => (
//                   <Link
//                     key={sub._id}
//                     to={`/${cat.slug}/${sub.slug}`}
//                     onClick={() => setMenuOpen(false)}
//                     className="pl-10 pr-6 py-2.5 text-[13px] font-medium text-gray-600 no-underline
//                       border-b border-gray-50 flex items-center gap-2 hover:text-[#ee7361] hover:bg-[#fff8f7] transition-colors"
//                   >
//                     <span className="w-1 h-1 rounded-full bg-[#ee7361] inline-block" />
//                     {sub.name}
//                   </Link>
//                 ))}
//               </div>
//             );
//           })}

//           {/* Auth / Wishlist / Cart */}
//           {isAuthenticated
//             ? <Link to="/profile" onClick={() => setMenuOpen(false)}
//               className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
//               {user?.name ? user.name.split(" ")[0] : "Profile"}
//             </Link>
//             : <Link to="/login" onClick={() => setMenuOpen(false)}
//               className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
//               Login
//             </Link>
//           }
//           <Link to="/wishlist" onClick={() => setMenuOpen(false)}
//             className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">Wishlist</Link>
//           <Link to="/cart" onClick={() => setMenuOpen(false)}
//             className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">Cart</Link>
//         </nav>
//       )}
//     </header>
//   );
// };

// export default Navbar;


// // Navbar.jsx
// import { useState, useRef, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import AccountDropdown from "./AccountDropdown";
// import { useGetCategroriesQuery, useSearchProductsQuery } from "../sections/categroryapisice";

// // ── Debounce hook ─────────────────────────────────────────────────────
// const useDebounce = (value, delay = 400) => {
//   const [debounced, setDebounced] = useState(value);
//   useEffect(() => {
//     const t = setTimeout(() => setDebounced(value), delay);
//     return () => clearTimeout(t);
//   }, [value, delay]);
//   return debounced;
// };

// // ── Search Dropdown Component ─────────────────────────────────────────
// const SearchDropdown = ({ searchVal, onClose, navigate }) => {
//   const debouncedQuery = useDebounce(searchVal, 400);

//   const { data, isLoading, isFetching } = useSearchProductsQuery(debouncedQuery);

//   const products = data?.data || [];
//   const loading = isLoading || isFetching;

//   if (debouncedQuery.trim().length < 2) return null;

//   return (
//     <div className="absolute right-0 top-[calc(100%+10px)] w-[420px] bg-white rounded-xl
//       shadow-2xl border border-gray-100 z-[99999] overflow-hidden">

//       {/* ── Header ── */}
//       <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
//         <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
//           {loading
//             ? "Searching…"
//             : `${products.length} result${products.length !== 1 ? "s" : ""} for "${debouncedQuery}"`}
//         </span>
//         {!loading && products.length > 0 && (
//           <button
//             onClick={() => {
//               navigate(`/search?q=${encodeURIComponent(debouncedQuery)}`);
//               onClose();
//             }}
//             className="text-[11px] font-bold text-[#ee7361] bg-transparent border-none
//               cursor-pointer hover:underline"
//           >
//             View all →
//           </button>
//         )}
//       </div>

//       {/* ── Loading skeletons ── */}
//       {loading && (
//         <div className="flex flex-col divide-y divide-gray-50">
//           {[1, 2, 3].map((i) => (
//             <div key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse">
//               <div className="w-[52px] h-[64px] rounded-lg bg-gray-200 shrink-0" />
//               <div className="flex flex-col gap-2 flex-1">
//                 <div className="h-2.5 bg-gray-200 rounded w-1/4" />
//                 <div className="h-3.5 bg-gray-200 rounded w-2/3" />
//                 <div className="h-2.5 bg-gray-100 rounded w-full" />
//                 <div className="h-3 bg-gray-200 rounded w-1/3 mt-1" />
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ── No results ── */}
//       {!loading && products.length === 0 && (
//         <div className="px-4 py-12 text-center">
//           <svg className="mx-auto mb-3 text-gray-200" width="36" height="36" viewBox="0 0 24 24"
//             fill="none" stroke="currentColor" strokeWidth="1.5">
//             <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
//           </svg>
//           <p className="text-[13px] text-gray-500 font-medium">
//             No results for <span className="text-gray-800">"{debouncedQuery}"</span>
//           </p>
//           <p className="text-[11px] text-gray-400 mt-1">Try a different keyword</p>
//         </div>
//       )}

//       {/* ── Results list ── */}
//       {!loading && products.length > 0 && (
//         <div className="max-h-[400px] overflow-y-auto divide-y divide-gray-50">
//           {products.map((product) => {
//             // Pick primary image, fallback to first
//             const primaryImage = [...(product.images || [])]
//               .sort((a, b) =>
//                 a.isPrimary === b.isPrimary
//                   ? a.sortOrder - b.sortOrder
//                   : a.isPrimary ? -1 : 1
//               )[0]?.url || "";

//             const discount =
//               product.mrp && product.minPrice
//                 ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
//                 : 0;

//             const isOutOfStock = product.stock === 0;

//             return (
//               <Link
//                 key={product._id}
//                 to={`/product/${product._id}`}
//                 onClick={onClose}
//                 className="flex items-center gap-3 px-4 py-3
//                   hover:bg-[#fff5f3] transition-colors duration-150 no-underline group"
//               >
//                 {/* Thumbnail */}
//                 <div className="relative w-[52px] h-[64px] rounded-lg overflow-hidden bg-gray-100 shrink-0">
//                   {primaryImage ? (
//                     <img
//                       src={primaryImage}
//                       alt={product.name || ""}
//                       className="w-full h-full object-cover object-top
//                         group-hover:scale-105 transition-transform duration-300"
//                     />
//                   ) : (
//                     <div className="w-full h-full bg-gray-200 flex items-center justify-center">
//                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
//                         stroke="#ccc" strokeWidth="1.5">
//                         <rect x="3" y="3" width="18" height="18" rx="2" />
//                         <circle cx="8.5" cy="8.5" r="1.5" />
//                         <path d="M21 15l-5-5L5 21" />
//                       </svg>
//                     </div>
//                   )}
//                   {isOutOfStock && (
//                     <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
//                       <span className="text-[7px] font-bold uppercase text-gray-500 text-center leading-tight px-1">
//                         Sold Out
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Info */}
//                 <div className="flex flex-col gap-0.5 flex-1 min-w-0">
//                   {/* Brand + Category */}
//                   <div className="flex items-center gap-2">
//                     <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
//                       {product.brand}
//                     </span>
//                     {product.category && (
//                       <span className="text-[10px] text-gray-300 uppercase tracking-wide">
//                         · {product.category}
//                       </span>
//                     )}
//                   </div>

//                   {/* Name */}
//                   <span className="text-[13px] font-semibold text-gray-900 leading-snug truncate">
//                     {product.name}
//                   </span>

//                   {/* Short description */}
//                   {product.shortDescription && (
//                     <span className="text-[11px] text-gray-400 truncate">
//                       {product.shortDescription}
//                     </span>
//                   )}

//                   {/* Price row */}
//                   <div className="flex items-center gap-2 mt-1">
//                     <span className="text-[13px] font-bold text-gray-900">
//                       ₹{product.minPrice ?? product.mrp}
//                     </span>
//                     {product.mrp > product.minPrice && (
//                       <span className="text-[11px] text-gray-400 line-through">
//                         ₹{product.mrp}
//                       </span>
//                     )}
//                     {discount > 0 && (
//                       <span className="text-[10px] font-bold text-green-600">
//                         {discount}% off
//                       </span>
//                     )}
//                   </div>

//                   {/* Tags */}
//                   {product.tags?.length > 0 && (
//                     <div className="flex gap-1 mt-1 flex-wrap">
//                       {product.tags.map((tag) => (
//                         <span key={tag}
//                           className="text-[9px] font-bold uppercase tracking-wide
//                             bg-gray-100 text-gray-500 px-1.5 py-[2px] rounded-sm">
//                           {tag}
//                         </span>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* Arrow */}
//                 <svg
//                   className="text-gray-300 group-hover:text-[#ee7361] transition-colors shrink-0"
//                   width="14" height="14" viewBox="0 0 24 24" fill="none"
//                   stroke="currentColor" strokeWidth="2.5"
//                 >
//                   <path d="M9 18l6-6-6-6" />
//                 </svg>
//               </Link>
//             );
//           })}
//         </div>
//       )}

//       {/* ── Footer — view all ── */}
//       {!loading && products.length > 0 && (
//         <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
//           <button
//             onClick={() => {
//               navigate(`/search?q=${encodeURIComponent(debouncedQuery)}`);
//               onClose();
//             }}
//             className="w-full text-center text-[12px] font-bold text-[#ee7361]
//               uppercase tracking-widest bg-transparent border-none cursor-pointer
//               hover:underline"
//           >
//             See all results for "{debouncedQuery}" →
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// // ── Navbar ────────────────────────────────────────────────────────────
// const Navbar = () => {
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [searchVal, setSearchVal] = useState("");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showAccount, setShowAccount] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);

//   const searchWrapperRef = useRef(null);
//   const navigate = useNavigate();

//   const { data, isLoading } = useGetCategroriesQuery();
//   const { user, isAuthenticated } = useSelector((state) => state.auth);

//   // Close search dropdown when clicking outside
//   useEffect(() => {
//     const handler = (e) => {
//       if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
//         setSearchVal("");
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const closeSearch = () => {
//     setSearchOpen(false);
//     setSearchVal("");
//   };

//   // ── Category tree ──
//   const allCategories = data?.data || [];
//   const parentCategories = allCategories
//     .filter((cat) => cat.parent === null && cat.isActive)
//     .sort((a, b) => a.sortOrder - b.sortOrder);

//   const getSubCategories = (parentName) =>
//     allCategories
//       .filter((cat) => cat.parent === parentName && cat.isActive)
//       .sort((a, b) => a.sortOrder - b.sortOrder);

//   const activeSubCategories = activeMenu ? getSubCategories(activeMenu) : [];
//   const activeParentCat = parentCategories.find((c) => c.name === activeMenu);

//   return (
//     <header
//       className="bg-white border-b-2 border-[#ee7361] sticky top-0 z-50"
//       style={{ position: "sticky" }}
//       onMouseLeave={() => setActiveMenu(null)}
//     >
//       {/* ── Main bar ── */}
//       <div className="max-w-[1280px] mx-auto px-6 h-[58px] flex items-center justify-between gap-4">

//         {/* Brand */}
//         <Link to="/" className="text-2xl font-bold shrink-0 no-underline">
//           <span className="text-[#ef8f65] italic font-extrabold">vedas</span>
//           <span className="text-black font-semibold">trams</span>
//         </Link>

//         {/* Desktop nav */}
//         <ul className="hidden lg:flex items-center gap-6 list-none m-0 p-0 flex-1 justify-center">
//           {isLoading
//             ? [1, 2, 3].map((i) => (
//               <li key={i}>
//                 <span className="inline-block w-14 h-4 bg-gray-200 rounded animate-pulse" />
//               </li>
//             ))
//             : parentCategories.map((cat) => (
//               <li key={cat._id} onMouseEnter={() => setActiveMenu(cat.name)}>
//                 <Link
//                   to={`/${cat.slug}`}
//                   className={`text-[13px] font-medium no-underline transition-colors duration-150 whitespace-nowrap
//                       ${activeMenu === cat.name ? "text-[#ee7361]" : "text-[#111] hover:text-[#ee7361]"}`}
//                 >
//                   {cat.name}
//                 </Link>
//               </li>
//             ))}
//         </ul>

//         {/* Right icons */}
//         <div className="flex items-center gap-3 shrink-0" onMouseEnter={() => setActiveMenu(null)}>

//           {/* ── Search ── */}
//           {searchOpen ? (
//             // Wrapper ref so outside clicks clear the dropdown
//             <div className="relative flex items-center" ref={searchWrapperRef}>
//               <span className="absolute left-2.5 pointer-events-none flex">
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
//                   stroke="#ee7361" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//                   <circle cx="11" cy="11" r="8" />
//                   <line x1="21" y1="21" x2="16.65" y2="16.65" />
//                 </svg>
//               </span>

//               <input
//                 autoFocus
//                 type="text"
//                 placeholder="Start typing to search"
//                 value={searchVal}
//                 onChange={(e) => setSearchVal(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Escape") closeSearch();
//                   if (e.key === "Enter" && searchVal.trim().length >= 2) {
//                     navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
//                     closeSearch();
//                   }
//                 }}
//                 className="w-[220px] sm:w-[280px] h-[36px] border-[1.5px] border-[#ee7361] rounded
//                   pl-8 pr-8 text-[13px] text-[#111] outline-none bg-white placeholder-gray-300"
//               />

//               <button
//                 onClick={closeSearch}
//                 className="absolute right-2 text-gray-400 hover:text-[#ee7361] text-xl leading-none
//                   transition-colors bg-transparent border-none cursor-pointer"
//               >
//                 ×
//               </button>

//               {/* Search dropdown — only when user types 2+ chars */}
//               {searchVal.trim().length >= 2 && (
//                 <SearchDropdown
//                   searchVal={searchVal}
//                   onClose={closeSearch}
//                   navigate={navigate}
//                 />
//               )}
//             </div>
//           ) : (
//             <button
//               onClick={() => setSearchOpen(true)}
//               className="bg-transparent border-none cursor-pointer p-1 text-[#111]
//                 hover:text-[#ee7361] transition-colors flex items-center"
//             >
//               <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
//                 stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <circle cx="11" cy="11" r="8" />
//                 <line x1="21" y1="21" x2="16.65" y2="16.65" />
//               </svg>
//             </button>
//           )}

//           {/* Account */}
//           <div className="relative"
//             onMouseEnter={() => setShowAccount(true)}
//             onMouseLeave={() => setShowAccount(false)}>
//             <button
//               className="bg-transparent border-none cursor-pointer p-1 text-[#111]
//                 hover:text-[#ee7361] transition-colors flex items-center"
//               title={isAuthenticated ? "Profile" : "Account"}
//             >
//               <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
//                 stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
//                 <circle cx="12" cy="7" r="4" />
//               </svg>
//             </button>
//             {showAccount && <AccountDropdown user={user} isAuthenticated={isAuthenticated} />}
//           </div>

//           {/* Wishlist */}
//           <Link to="/wishlist"
//             className="hidden md:flex p-1 text-[#111] hover:text-[#ee7361] transition-colors items-center">
//             <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
//               stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//             </svg>
//           </Link>

//           {/* Cart */}
//           <Link to="/cart"
//             className="hidden md:flex relative p-1 text-[#111] hover:text-[#ee7361] transition-colors items-center">
//             <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
//               stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//               <line x1="3" y1="6" x2="21" y2="6" />
//               <path d="M16 10a4 4 0 0 1-8 0" />
//             </svg>
//           </Link>

//           {/* Hamburger */}
//           <button
//             className="lg:hidden bg-transparent border-none cursor-pointer p-1 text-[#111] flex flex-col gap-[5px]"
//             onClick={() => setMenuOpen((v) => !v)}
//           >
//             <span className="block w-[22px] h-[2px] bg-current rounded" />
//             <span className="block w-[22px] h-[2px] bg-current rounded" />
//             <span className="block w-[22px] h-[2px] bg-current rounded" />
//           </button>
//         </div>
//       </div>

//       {/* ── MEGA MENU ── */}
//       {activeMenu && activeSubCategories.length > 0 && (
//         <div
//           className="absolute left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-gray-100 rounded-md z-[9999] flex"
//           style={{ top: "100%", width: 860 }}
//           onMouseEnter={() => setActiveMenu(activeMenu)}
//         >
//           <div className="py-6 px-6 flex flex-col border-r border-gray-100 min-w-[260px]">
//             <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 px-2">
//               Shop {activeMenu}
//             </p>
//             {activeSubCategories.map((sub) => (
//               <Link
//                 key={sub._id}
//                 to={`/${activeMenu.toLowerCase()}/${sub.slug}`}
//                 className="text-[13px] text-gray-700 no-underline py-[7px] px-2 rounded-sm
//                   hover:bg-[#fff5f3] hover:text-[#ee7361] transition-colors duration-150 font-medium"
//               >
//                 {sub.name}
//               </Link>
//             ))}
//           </div>

//           <div className="flex gap-5 p-6 items-start flex-1 justify-center flex-wrap">
//             {activeParentCat?.thumbnail && (
//               <Link to={`/${activeParentCat.slug}`}
//                 className="flex flex-col items-center group no-underline">
//                 <div className="overflow-hidden rounded w-[190px] h-[200px]">
//                   <img src={activeParentCat.thumbnail} alt={activeParentCat.name}
//                     className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
//                 </div>
//                 <span className="mt-2 text-[11px] font-bold tracking-widest text-[#111]
//                   uppercase underline underline-offset-2 group-hover:text-[#ee7361] transition-colors duration-150">
//                   All {activeParentCat.name}
//                 </span>
//               </Link>
//             )}
//             {activeSubCategories.filter((s) => s.thumbnail).slice(0, 2).map((sub) => (
//               <Link key={sub._id} to={`/${activeMenu.toLowerCase()}/${sub.slug}`}
//                 className="flex flex-col items-center group no-underline">
//                 <div className="overflow-hidden rounded w-[190px] h-[200px]">
//                   <img src={sub.thumbnail} alt={sub.name}
//                     className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
//                 </div>
//                 <span className="mt-2 text-[11px] font-bold tracking-widest text-[#111]
//                   uppercase underline underline-offset-2 group-hover:text-[#ee7361] transition-colors duration-150">
//                   {sub.name}
//                 </span>
//               </Link>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ── Mobile drawer ── */}
//       {menuOpen && (
//         <nav className="lg:hidden flex flex-col bg-white border-t border-gray-100 pb-4 max-h-[80vh] overflow-y-auto">
//           {parentCategories.map((cat) => {
//             const subs = getSubCategories(cat.name);
//             return (
//               <div key={cat._id}>
//                 <Link to={`/${cat.slug}`} onClick={() => setMenuOpen(false)}
//                   className="px-6 py-3 text-[14px] font-bold text-[#111] no-underline
//                     border-b border-gray-100 flex items-center justify-between
//                     hover:text-[#ee7361] hover:bg-[#fff8f7] transition-colors">
//                   {cat.name}
//                 </Link>
//                 {subs.map((sub) => (
//                   <Link key={sub._id} to={`/${cat.slug}/${sub.slug}`} onClick={() => setMenuOpen(false)}
//                     className="pl-10 pr-6 py-2.5 text-[13px] font-medium text-gray-600 no-underline
//                       border-b border-gray-50 flex items-center gap-2
//                       hover:text-[#ee7361] hover:bg-[#fff8f7] transition-colors">
//                     <span className="w-1 h-1 rounded-full bg-[#ee7361] inline-block" />
//                     {sub.name}
//                   </Link>
//                 ))}
//               </div>
//             );
//           })}
//           {isAuthenticated
//             ? <Link to="/profile" onClick={() => setMenuOpen(false)}
//               className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
//               {user?.name ? user.name.split(" ")[0] : "Profile"}
//             </Link>
//             : <Link to="/login" onClick={() => setMenuOpen(false)}
//               className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
//               Login
//             </Link>
//           }
//           <Link to="/wishlist" onClick={() => setMenuOpen(false)}
//             className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
//             Wishlist
//           </Link>
//           <Link to="/cart" onClick={() => setMenuOpen(false)}
//             className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
//             Cart
//           </Link>
//         </nav>
//       )}
//     </header>
//   );
// };

// export default Navbar;

// Navbar.jsx
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import AccountDropdown from "./AccountDropdown";
import { useGetCategroriesQuery, useSearchProductsQuery } from "../sections/categroryapisice";

// ── Debounce hook ─────────────────────────────────────────────────────
const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
};

// ── Category Hover Dropdown — all clicks go to /search?q= ─────────────
const CategorySearchDropdown = ({ categoryName, onClose, navigate }) => {
  const { data, isLoading, isFetching } = useSearchProductsQuery(categoryName, {
    skip: !categoryName,
  });

  const products = data?.data || [];
  const loading = isLoading || isFetching;

  const goToSearch = () => {
    navigate(`/search?q=${encodeURIComponent(categoryName)}`);
    onClose();
  };

  return (
    <div
      className="absolute left-0 top-[calc(100%+12px)] w-[420px] bg-white rounded-xl
        shadow-2xl border border-gray-100 z-[99999] overflow-hidden"
      onMouseEnter={(e) => e.stopPropagation()}
      onMouseLeave={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
          {loading
            ? "Searching…"
            : `${products.length} result${products.length !== 1 ? "s" : ""} in "${categoryName}"`}
        </span>
        {!loading && products.length > 0 && (
          <button
            onClick={goToSearch}
            className="text-[11px] font-bold text-[#ee7361] bg-transparent border-none
              cursor-pointer hover:underline"
          >
            View all →
          </button>
        )}
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="flex flex-col divide-y divide-gray-50">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse">
              <div className="w-[52px] h-[64px] rounded-lg bg-gray-200 shrink-0" />
              <div className="flex flex-col gap-2 flex-1">
                <div className="h-2.5 bg-gray-200 rounded w-1/4" />
                <div className="h-3.5 bg-gray-200 rounded w-2/3" />
                <div className="h-2.5 bg-gray-100 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-1/3 mt-1" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No results */}
      {!loading && products.length === 0 && (
        <div className="px-4 py-12 text-center">
          <svg className="mx-auto mb-3 text-gray-200" width="36" height="36" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p className="text-[13px] text-gray-500 font-medium">
            No products in <span className="text-gray-800">"{categoryName}"</span>
          </p>
        </div>
      )}

      {/* Results — every row click goes to /search?q= */}
      {!loading && products.length > 0 && (
        <div className="max-h-[360px] overflow-y-auto divide-y divide-gray-50">
          {products.slice(0, 6).map((product) => {
            const primaryImage = [...(product.images || [])]
              .sort((a, b) =>
                a.isPrimary === b.isPrimary
                  ? a.sortOrder - b.sortOrder
                  : a.isPrimary ? -1 : 1
              )[0]?.url || "";

            const discount =
              product.mrp && product.minPrice
                ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
                : 0;

            return (
              <div
                key={product._id}
                onClick={goToSearch} // ← always goes to search page
                className="flex items-center gap-3 px-4 py-3
                  hover:bg-[#fff5f3] transition-colors duration-150 cursor-pointer group"
              >
                {/* Thumbnail */}
                <div className="w-[52px] h-[64px] rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  {primaryImage ? (
                    <img src={primaryImage} alt={product.name || ""}
                      className="w-full h-full object-cover object-top
                        group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="#ccc" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
                      {product.brand}
                    </span>
                    {product.category?.name && (
                      <span className="text-[10px] text-gray-300 uppercase tracking-wide">
                        · {product.category.name}
                      </span>
                    )}
                  </div>
                  <span className="text-[13px] font-semibold text-gray-900 leading-snug truncate">
                    {product.name}
                  </span>
                  {product.shortDescription && (
                    <span className="text-[11px] text-gray-400 truncate">
                      {product.shortDescription}
                    </span>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[13px] font-bold text-gray-900">
                      ₹{product.minPrice ?? product.mrp}
                    </span>
                    {product.mrp > product.minPrice && (
                      <span className="text-[11px] text-gray-400 line-through">
                        ₹{product.mrp}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="text-[10px] font-bold text-green-600">
                        {discount}% off
                      </span>
                    )}
                  </div>
                  {product.tags?.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {product.tags.map((tag) => (
                        <span key={tag}
                          className="text-[9px] font-bold uppercase tracking-wide
                            bg-gray-100 text-gray-500 px-1.5 py-[2px] rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <svg className="text-gray-300 group-hover:text-[#ee7361] transition-colors shrink-0"
                  width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      {!loading && products.length > 0 && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
          <button
            onClick={goToSearch}
            className="w-full text-center text-[12px] font-bold text-[#ee7361]
              uppercase tracking-widest bg-transparent border-none cursor-pointer hover:underline"
          >
            See all "{categoryName}" results →
          </button>
        </div>
      )}
    </div>
  );
};

// ── Search Dropdown (input bar) ───────────────────────────────────────
const SearchDropdown = ({ searchVal, onClose, navigate }) => {
  const debouncedQuery = useDebounce(searchVal, 400);
  const { data, isLoading, isFetching } = useSearchProductsQuery(debouncedQuery);
  const products = data?.data || [];
  const loading = isLoading || isFetching;

  if (debouncedQuery.trim().length < 2) return null;

  return (
    <div className="absolute right-0 top-[calc(100%+10px)] w-[420px] bg-white rounded-xl
      shadow-2xl border border-gray-100 z-[99999] overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
          {loading
            ? "Searching…"
            : `${products.length} result${products.length !== 1 ? "s" : ""} for "${debouncedQuery}"`}
        </span>
        {!loading && products.length > 0 && (
          <button
            onClick={() => { navigate(`/search?q=${encodeURIComponent(debouncedQuery)}`); onClose(); }}
            className="text-[11px] font-bold text-[#ee7361] bg-transparent border-none cursor-pointer hover:underline"
          >
            View all →
          </button>
        )}
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="flex flex-col divide-y divide-gray-50">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse">
              <div className="w-[52px] h-[64px] rounded-lg bg-gray-200 shrink-0" />
              <div className="flex flex-col gap-2 flex-1">
                <div className="h-2.5 bg-gray-200 rounded w-1/4" />
                <div className="h-3.5 bg-gray-200 rounded w-2/3" />
                <div className="h-2.5 bg-gray-100 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-1/3 mt-1" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No results */}
      {!loading && products.length === 0 && (
        <div className="px-4 py-12 text-center">
          <svg className="mx-auto mb-3 text-gray-200" width="36" height="36" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p className="text-[13px] text-gray-500 font-medium">
            No results for <span className="text-gray-800">"{debouncedQuery}"</span>
          </p>
          <p className="text-[11px] text-gray-400 mt-1">Try a different keyword</p>
        </div>
      )}

      {/* Results — clicking product goes to product page */}
      {!loading && products.length > 0 && (
        <div className="max-h-[400px] overflow-y-auto divide-y divide-gray-50">
          {products.map((product) => {
            const primaryImage = [...(product.images || [])]
              .sort((a, b) =>
                a.isPrimary === b.isPrimary
                  ? a.sortOrder - b.sortOrder
                  : a.isPrimary ? -1 : 1
              )[0]?.url || "";

            const discount =
              product.mrp && product.minPrice
                ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
                : 0;

            const isOutOfStock = product.stock === 0;

            return (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3
                  hover:bg-[#fff5f3] transition-colors duration-150 no-underline group"
              >
                <div className="relative w-[52px] h-[64px] rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  {primaryImage ? (
                    <img src={primaryImage} alt={product.name || ""}
                      className="w-full h-full object-cover object-top
                        group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="#ccc" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                  )}
                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                      <span className="text-[7px] font-bold uppercase text-gray-500 text-center leading-tight px-1">
                        Sold Out
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
                      {product.brand}
                    </span>
                    {product.category?.name && (
                      <span className="text-[10px] text-gray-300 uppercase tracking-wide">
                        · {product.category.name}
                      </span>
                    )}
                  </div>
                  <span className="text-[13px] font-semibold text-gray-900 leading-snug truncate">
                    {product.name}
                  </span>
                  {product.shortDescription && (
                    <span className="text-[11px] text-gray-400 truncate">
                      {product.shortDescription}
                    </span>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[13px] font-bold text-gray-900">
                      ₹{product.minPrice ?? product.mrp}
                    </span>
                    {product.mrp > product.minPrice && (
                      <span className="text-[11px] text-gray-400 line-through">
                        ₹{product.mrp}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="text-[10px] font-bold text-green-600">
                        {discount}% off
                      </span>
                    )}
                  </div>
                  {product.tags?.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {product.tags.map((tag) => (
                        <span key={tag}
                          className="text-[9px] font-bold uppercase tracking-wide
                            bg-gray-100 text-gray-500 px-1.5 py-[2px] rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <svg className="text-gray-300 group-hover:text-[#ee7361] transition-colors shrink-0"
                  width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </Link>
            );
          })}
        </div>
      )}

      {/* Footer */}
      {!loading && products.length > 0 && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
          <button
            onClick={() => { navigate(`/search?q=${encodeURIComponent(debouncedQuery)}`); onClose(); }}
            className="w-full text-center text-[12px] font-bold text-[#ee7361]
              uppercase tracking-widest bg-transparent border-none cursor-pointer hover:underline"
          >
            See all results for "{debouncedQuery}" →
          </button>
        </div>
      )}
    </div>
  );
};

// ── Navbar ────────────────────────────────────────────────────────────
const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [hoveredCat, setHoveredCat] = useState(null);

  const searchWrapperRef = useRef(null);
  const navigate = useNavigate();

  const { data, isLoading } = useGetCategroriesQuery();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    const handler = (e) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setSearchVal("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const closeAll = () => {
    setSearchOpen(false);
    setSearchVal("");
    setHoveredCat(null);
    setActiveMenu(null);
  };

  const allCategories = data?.data || [];
  const parentCategories = allCategories
    .filter((cat) => cat.parent === null && cat.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const getSubCategories = (parentName) =>
    allCategories
      .filter((cat) => cat.parent === parentName && cat.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder);

  const activeSubCategories = activeMenu ? getSubCategories(activeMenu) : [];
  const activeParentCat = parentCategories.find((c) => c.name === activeMenu);

  return (
    <header
      className="bg-white border-b-2 border-[#ee7361] sticky top-0 z-50"
      style={{ position: "sticky" }}
      onMouseLeave={() => {
        setActiveMenu(null);
        setHoveredCat(null);
      }}
    >
      {/* ── Main bar ── */}
      <div className="max-w-[1280px] mx-auto px-6 h-[58px] flex items-center justify-between gap-4">

        {/* Brand */}
        <Link to="/" className="text-2xl font-bold shrink-0 no-underline">
          <span className="text-[#ef8f65] italic font-extrabold">vedas</span>
          <span className="text-black font-semibold">trams</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-6 list-none m-0 p-0 flex-1 justify-center">
          {isLoading
            ? [1, 2, 3].map((i) => (
              <li key={i}>
                <span className="inline-block w-14 h-4 bg-gray-200 rounded animate-pulse" />
              </li>
            ))
            : parentCategories.map((cat) => (
              <li
                key={cat._id}
                className="relative"
                onMouseEnter={() => {
                  setActiveMenu(cat.name);
                  setHoveredCat(cat.name);
                }}
                onMouseLeave={() => setHoveredCat(null)}
              >
                {/* nav link → search page */}
                <Link
                  to={`/search?q=${encodeURIComponent(cat.name)}`}
                  onClick={closeAll}
                  className={`text-[13px] font-medium no-underline transition-colors
                      duration-150 whitespace-nowrap
                      ${activeMenu === cat.name
                      ? "text-[#ee7361]"
                      : "text-[#111] hover:text-[#ee7361]"}`}
                >
                  {cat.name}
                </Link>

                {/* hover → show product search dropdown */}
                {hoveredCat === cat.name && (
                  <CategorySearchDropdown
                    categoryName={cat.name}
                    onClose={closeAll}
                    navigate={navigate}
                  />
                )}
              </li>
            ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center gap-3 shrink-0" onMouseEnter={() => setActiveMenu(null)}>

          {/* Search */}
          {searchOpen ? (
            <div className="relative flex items-center" ref={searchWrapperRef}>
              <span className="absolute left-2.5 pointer-events-none flex">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="#ee7361" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                autoFocus
                type="text"
                placeholder="Start typing to search"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") closeAll();
                  if (e.key === "Enter" && searchVal.trim().length >= 2) {
                    navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
                    closeAll();
                  }
                }}
                className="w-[220px] sm:w-[280px] h-[36px] border-[1.5px] border-[#ee7361] rounded
                  pl-8 pr-8 text-[13px] text-[#111] outline-none bg-white placeholder-gray-300"
              />
              <button onClick={closeAll}
                className="absolute right-2 text-gray-400 hover:text-[#ee7361] text-xl leading-none
                  transition-colors bg-transparent border-none cursor-pointer">
                ×
              </button>
              {searchVal.trim().length >= 2 && (
                <SearchDropdown searchVal={searchVal} onClose={closeAll} navigate={navigate} />
              )}
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)}
              className="bg-transparent border-none cursor-pointer p-1 text-[#111]
                hover:text-[#ee7361] transition-colors flex items-center">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          )}

          {/* Account */}
          <div className="relative"
            onMouseEnter={() => setShowAccount(true)}
            onMouseLeave={() => setShowAccount(false)}>
            <button className="bg-transparent border-none cursor-pointer p-1 text-[#111]
              hover:text-[#ee7361] transition-colors flex items-center"
              title={isAuthenticated ? "Profile" : "Account"}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            {showAccount && <AccountDropdown user={user} isAuthenticated={isAuthenticated} />}
          </div>

          {/* Wishlist */}
          <Link to="/wishlist"
            className="hidden md:flex p-1 text-[#111] hover:text-[#ee7361] transition-colors items-center">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </Link>

          {/* Cart */}
          <Link to="/cart"
            className="hidden md:flex relative p-1 text-[#111] hover:text-[#ee7361] transition-colors items-center">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </Link>

          {/* Hamburger */}
          <button
            className="lg:hidden bg-transparent border-none cursor-pointer p-1 text-[#111] flex flex-col gap-[5px]"
            onClick={() => setMenuOpen((v) => !v)}>
            <span className="block w-[22px] h-[2px] bg-current rounded" />
            <span className="block w-[22px] h-[2px] bg-current rounded" />
            <span className="block w-[22px] h-[2px] bg-current rounded" />
          </button>
        </div>
      </div>

      {/* ── MEGA MENU — hidden when category hover dropdown is showing ── */}
      {activeMenu && !hoveredCat && activeSubCategories.length > 0 && (
        <div
          className="absolute left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-gray-100 rounded-md z-[9999] flex"
          style={{ top: "100%", width: 860 }}
          onMouseEnter={() => setActiveMenu(activeMenu)}
        >
          <div className="py-6 px-6 flex flex-col border-r border-gray-100 min-w-[260px]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 px-2">
              Shop {activeMenu}
            </p>
            {activeSubCategories.map((sub) => (
              <Link
                key={sub._id}
                to={`/search?q=${encodeURIComponent(sub.name)}`}
                onClick={closeAll}
                className="text-[13px] text-gray-700 no-underline py-[7px] px-2 rounded-sm
                  hover:bg-[#fff5f3] hover:text-[#ee7361] transition-colors duration-150 font-medium"
              >
                {sub.name}
              </Link>
            ))}
          </div>

          <div className="flex gap-5 p-6 items-start flex-1 justify-center flex-wrap">
            {activeParentCat?.thumbnail && (
              <Link
                to={`/search?q=${encodeURIComponent(activeParentCat.name)}`}
                onClick={closeAll}
                className="flex flex-col items-center group no-underline">
                <div className="overflow-hidden rounded w-[190px] h-[200px]">
                  <img src={activeParentCat.thumbnail} alt={activeParentCat.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                </div>
                <span className="mt-2 text-[11px] font-bold tracking-widest text-[#111]
                  uppercase underline underline-offset-2 group-hover:text-[#ee7361] transition-colors duration-150">
                  All {activeParentCat.name}
                </span>
              </Link>
            )}
            {activeSubCategories.filter((s) => s.thumbnail).slice(0, 2).map((sub) => (
              <Link
                key={sub._id}
                to={`/search?q=${encodeURIComponent(sub.name)}`}
                onClick={closeAll}
                className="flex flex-col items-center group no-underline">
                <div className="overflow-hidden rounded w-[190px] h-[200px]">
                  <img src={sub.thumbnail} alt={sub.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                </div>
                <span className="mt-2 text-[11px] font-bold tracking-widest text-[#111]
                  uppercase underline underline-offset-2 group-hover:text-[#ee7361] transition-colors duration-150">
                  {sub.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <nav className="lg:hidden flex flex-col bg-white border-t border-gray-100 pb-4 max-h-[80vh] overflow-y-auto">
          {parentCategories.map((cat) => {
            const subs = getSubCategories(cat.name);
            return (
              <div key={cat._id}>
                <Link
                  to={`/search?q=${encodeURIComponent(cat.name)}`}
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-3 text-[14px] font-bold text-[#111] no-underline
                    border-b border-gray-100 flex items-center justify-between
                    hover:text-[#ee7361] hover:bg-[#fff8f7] transition-colors">
                  {cat.name}
                </Link>
                {subs.map((sub) => (
                  <Link
                    key={sub._id}
                    to={`/search?q=${encodeURIComponent(sub.name)}`}
                    onClick={() => setMenuOpen(false)}
                    className="pl-10 pr-6 py-2.5 text-[13px] font-medium text-gray-600 no-underline
                      border-b border-gray-50 flex items-center gap-2
                      hover:text-[#ee7361] hover:bg-[#fff8f7] transition-colors">
                    <span className="w-1 h-1 rounded-full bg-[#ee7361] inline-block" />
                    {sub.name}
                  </Link>
                ))}
              </div>
            );
          })}
          {isAuthenticated
            ? <Link to="/profile" onClick={() => setMenuOpen(false)}
              className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
              {user?.name ? user.name.split(" ")[0] : "Profile"}
            </Link>
            : <Link to="/login" onClick={() => setMenuOpen(false)}
              className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
              Login
            </Link>
          }
          <Link to="/wishlist" onClick={() => setMenuOpen(false)}
            className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
            Wishlist
          </Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)}
            className="px-6 py-3 text-[14px] font-medium text-[#111] no-underline border-b border-gray-50 hover:text-[#ee7361]">
            Cart
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
