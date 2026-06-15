// // // pages/ProductDetail.jsx
// // import { useState } from "react";
// // import { useParams, Link, useNavigate } from "react-router-dom";
// // import { useGetProductDetailQuery } from "./productApiSlice";
// // import { useAddToCartMutation, useGetCartQuery } from "../addtoCart/addtocartapislice";
// // import AddToCartModal from "../addtoCart/AddToCartModal";

// // // ── Skeleton ──────────────────────────────────────────────────────────
// // const DetailSkeleton = () => (
// //     <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-6 animate-pulse">
// //         <div className="h-3 bg-gray-200 rounded w-64 mb-6" />
// //         <div className="flex flex-col lg:flex-row gap-10">
// //             <div className="w-full lg:w-[55%]">
// //                 <div className="bg-gray-200 rounded" style={{ aspectRatio: "3/4" }} />
// //                 <div className="flex gap-3 mt-3">
// //                     {[1, 2, 3, 4].map(i => (
// //                         <div key={i} className="w-[70px] h-[85px] bg-gray-200 rounded" />
// //                     ))}
// //                 </div>
// //             </div>
// //             <div className="flex-1 flex flex-col gap-4 pt-2">
// //                 <div className="h-6 bg-gray-200 rounded w-3/4" />
// //                 <div className="h-5 bg-gray-200 rounded w-1/3" />
// //                 <div className="h-4 bg-gray-200 rounded w-1/4" />
// //                 <div className="h-4 bg-gray-200 rounded w-full mt-4" />
// //                 <div className="flex gap-2 mt-2">
// //                     {[1, 2, 3, 4, 5].map(i => (
// //                         <div key={i} className="h-8 w-10 bg-gray-200 rounded-full" />
// //                     ))}
// //                 </div>
// //                 <div className="flex gap-3 mt-4">
// //                     <div className="h-11 flex-1 bg-gray-200 rounded" />
// //                     <div className="h-11 flex-1 bg-gray-200 rounded" />
// //                 </div>
// //             </div>
// //         </div>
// //     </div>
// // );

// // // ── Main Product Detail ───────────────────────────────────────────────
// // const ProductDetail = () => {
// //     const { id } = useParams();
// //     const navigate = useNavigate();

// //     const { data, isLoading, error } = useGetProductDetailQuery(id);
// //     const product = data?.data?.product

// //     const [activeImg, setActiveImg] = useState(0);
// //     const [selectedColour, setSelectedColour] = useState("");
// //     const [selectedSize, setSelectedSize] = useState("");
// //     const [qty, setQty] = useState(1);
// //     const [addedToCart, setAddedToCart] = useState(false);
// //     const [sizeError, setSizeError] = useState(false);
// //     const [wished, setWished] = useState(false);
// //     const [modalOpen, setModalOpen] = useState(false);
// //     const [addedProduct, setAddedProduct] = useState(null);
// //     const [addedVariant, setAddedVariant] = useState(null);

// //     const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();
// //     const { data: cartData, refetch } = useGetCartQuery();


// //     if (isLoading) return <DetailSkeleton />;

// //     if (error || !product) return (
// //         <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-6">
// //             <p className="text-[16px] font-semibold text-gray-500 m-0">Product not found</p>
// //             <Link to="/"
// //                 className="px-5 py-2.5 bg-gray-900 text-white text-[12px] font-bold
// //           uppercase tracking-widest rounded no-underline hover:bg-[#ee7361] transition-colors">
// //                 Back to Home
// //             </Link>
// //         </div>
// //     );

// //     // ── Derived data ──
// //     const sortedImages = [...(product.images || [])].sort((a, b) =>
// //         a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
// //     );

// //     const displayColour = selectedColour || product.availableColours?.[0] || "";
// //     const displayMrp = product.mrp;
// //     const displayPrice = product.minPrice ?? product.mrp;
// //     const discount = displayMrp && displayPrice
// //         ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
// //         : 0;
// //     const isInStock = product.totalStock > 0;

// //     // Sizes for selected colour
// //     const sizesForColour = product.variants
// //         ?.filter(v => v.colour === displayColour && v.status === "active")
// //         .map(v => v.size) || product.availableSizes || [];


// //     console.log(product.variants, "product.variants?")
// //     const activeVariant = product.variants?.find(
// //         v => v.size === selectedSize && v.colour === displayColour
// //     );

// //     console.log(activeVariant, "activeVariant")


// //     const isOutOfStock = activeVariant
// //         ? activeVariant.stockQty === 0
// //         : !isInStock;

// //     const categoryName = typeof product.category === "object"
// //         ? product.category.name
// //         : product.category || "";

// //     const categorySlug = typeof product.category === "object"
// //         ? product.category.slug
// //         : (product.category || "").toLowerCase();

// //     // 2. Fix handleAddToCart — replace selectedVariant with activeVariant
// //     const handleAddToCart = async () => {
// //         if (!selectedSize) { setSizeError(true); return; }  // ← guard size first
// //         if (!activeVariant) return;

// //         try {
// //             await addToCart({
// //                 productId: product._id,
// //                 variantId: activeVariant._id,  // ← was selectedVariant._id
// //                 quantity: qty,
// //             }).unwrap();

// //             setAddedProduct(product);
// //             setAddedVariant(activeVariant);  // ← was selectedVariant
// //             setModalOpen(true);
// //         } catch (err) {
// //             console.error("Add to cart failed", err);
// //         }
// //     };
// //     // Calculate cart subtotal from cart data
// //     const cartSubtotal = cartData?.data?.items?.reduce(
// //         (sum, item) => sum + item.price * item.quantity, 0
// //     ) || 0;
// //     const handleBuyNow = () => {
// //         if (!selectedSize) { setSizeError(true); return; }
// //         setSizeError(false);
// //         navigate("/cart");
// //     };

// //     return (
// //         <div className="min-h-screen bg-white">
// //             <div className="max-w-[1100px] mx-auto px-4 sm:px-8">

// //                 {/* ── Breadcrumb ── */}
// //                 <nav className="flex items-center gap-1 text-[11px] text-gray-400 py-3 flex-wrap">
// //                     <Link to="/" className="hover:text-gray-700 no-underline transition-colors">
// //                         Home
// //                     </Link>
// //                     <span className="text-gray-300 mx-0.5">›</span>
// //                     {categoryName && (
// //                         <>
// //                             <Link to={`/${categorySlug}`}
// //                                 className="hover:text-gray-700 no-underline transition-colors capitalize">
// //                                 {categoryName}
// //                             </Link>
// //                             <span className="text-gray-300 mx-0.5">›</span>
// //                         </>
// //                     )}
// //                     <span className="text-gray-700 font-medium truncate max-w-[200px] sm:max-w-none">
// //                         {product.name}
// //                     </span>
// //                 </nav>

// //                 {/* ── Main layout ── */}
// //                 <div className="flex flex-col lg:flex-row gap-8 xl:gap-14 pb-16">

// //                     {/* ═══ LEFT — Images ═══ */}
// //                     <div className="w-full lg:w-[52%]">

// //                         {/* Main image */}
// //                         <div
// //                             className="relative overflow-hidden bg-[#f6f6f4] rounded"
// //                             style={{ aspectRatio: "3/4" }}
// //                         >
// //                             <img
// //                                 src={sortedImages[activeImg]?.url || ""}
// //                                 alt={product.name}
// //                                 className="w-full h-full object-cover object-top transition-opacity duration-300"
// //                             />

// //                             {/* Prev / Next arrows */}
// //                             {sortedImages.length > 1 && (
// //                                 <>
// //                                     <button
// //                                         onClick={() => setActiveImg(i => (i - 1 + sortedImages.length) % sortedImages.length)}
// //                                         className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
// //                       bg-white shadow border border-gray-200 flex items-center justify-center
// //                       cursor-pointer hover:shadow-md transition-all z-10"
// //                                     >
// //                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
// //                                             stroke="#555" strokeWidth="2.5">
// //                                             <path d="M15 18l-6-6 6-6" />
// //                                         </svg>
// //                                     </button>
// //                                     <button
// //                                         onClick={() => setActiveImg(i => (i + 1) % sortedImages.length)}
// //                                         className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
// //                       bg-white shadow border border-gray-200 flex items-center justify-center
// //                       cursor-pointer hover:shadow-md transition-all z-10"
// //                                     >
// //                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
// //                                             stroke="#555" strokeWidth="2.5">
// //                                             <path d="M9 18l6-6-6-6" />
// //                                         </svg>
// //                                     </button>
// //                                 </>
// //                             )}
// //                         </div>

// //                         {/* Thumbnail strip */}
// //                         {sortedImages.length > 1 && (
// //                             <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
// //                                 {sortedImages.map((img, i) => (
// //                                     <button
// //                                         key={i}
// //                                         onClick={() => setActiveImg(i)}
// //                                         className={`shrink-0 overflow-hidden rounded border-[1.5px] cursor-pointer
// //                       p-0 bg-transparent transition-all
// //                       ${activeImg === i
// //                                                 ? "border-gray-900"
// //                                                 : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
// //                                             }`}
// //                                         style={{ width: 70, height: 85 }}
// //                                     >
// //                                         <img
// //                                             src={img.url}
// //                                             alt={`View ${i + 1}`}
// //                                             className="w-full h-full object-cover object-top"
// //                                         />
// //                                     </button>
// //                                 ))}
// //                             </div>
// //                         )}
// //                     </div>

// //                     {/* ═══ RIGHT — Info ═══ */}
// //                     <div className="w-full lg:w-[48%] flex flex-col gap-5 lg:pt-2">

// //                         {/* Tags */}
// //                         <div className="flex gap-1.5 flex-wrap -mb-2">
// //                             {product.isFeatured && (
// //                                 <span className="text-[9px] font-bold uppercase tracking-widest
// //                   bg-[#ee7361] text-white px-2 py-[3px] rounded-sm">
// //                                     Featured
// //                                 </span>
// //                             )}
// //                             {product.tags?.map(tag => (
// //                                 <span key={tag}
// //                                     className="text-[9px] font-bold uppercase tracking-widest
// //                     bg-gray-900 text-white px-2 py-[3px] rounded-sm">
// //                                     {tag}
// //                                 </span>
// //                             ))}
// //                         </div>

// //                         {/* Product name */}
// //                         <h1
// //                             className="m-0 text-gray-900 font-semibold leading-snug"
// //                             style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
// //                         >
// //                             {product.name}
// //                         </h1>

// //                         {/* Price + stock */}
// //                         <div className="flex flex-col gap-1">
// //                             <div className="flex items-baseline gap-3 flex-wrap">
// //                                 <span className="text-[18px] font-semibold text-gray-900">
// //                                     MRP ₹{displayMrp?.toLocaleString("en-IN")}.00
// //                                 </span>
// //                                 {discount > 0 && (
// //                                     <>
// //                                         <span className="text-[14px] text-gray-400 line-through">
// //                                             ₹{displayPrice?.toLocaleString("en-IN")}
// //                                         </span>
// //                                         <span className="text-[13px] font-bold text-green-600">
// //                                             {discount}% OFF
// //                                         </span>
// //                                     </>
// //                                 )}
// //                             </div>

// //                             {/* Inclusive + stock indicator */}
// //                             <div className="flex items-center gap-4">
// //                                 <span className="text-[11px] text-gray-400">
// //                                     (Inclusive of All Taxes)
// //                                 </span>
// //                                 <div className="flex items-center gap-1.5">
// //                                     <span
// //                                         className="w-2 h-2 rounded-full"
// //                                         style={{ backgroundColor: isInStock ? "#22c55e" : "#ef4444" }}
// //                                     />
// //                                     <span className={`text-[12px] font-medium
// //                     ${isInStock ? "text-green-600" : "text-red-500"}`}>
// //                                         {isInStock ? "In stock" : "Out of stock"}
// //                                     </span>
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         {/* ── Colours — shown as image thumbnails like in screenshot ── */}
// //                         {product.availableColours?.length > 0 && (
// //                             <div>
// //                                 <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">
// //                                     Colors
// //                                 </p>
// //                                 <div className="flex gap-2 flex-wrap">
// //                                     {product.availableColours.map((colour, idx) => {
// //                                         const variantImg = product.variants?.find(v => v.colour === colour);
// //                                         const imgUrl = sortedImages[idx]?.url || sortedImages[0]?.url || "";
// //                                         const isActive = displayColour === colour;

// //                                         return (
// //                                             <button
// //                                                 key={colour}
// //                                                 onClick={() => {
// //                                                     setSelectedColour(colour);
// //                                                     setSelectedSize("");
// //                                                     setActiveImg(idx < sortedImages.length ? idx : 0);
// //                                                 }}
// //                                                 title={colour}
// //                                                 className={`overflow-hidden rounded cursor-pointer p-0 bg-transparent
// //                           border-2 transition-all shrink-0
// //                           ${isActive
// //                                                         ? "border-gray-900"
// //                                                         : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
// //                                                     }`}
// //                                                 style={{ width: 56, height: 68 }}
// //                                             >
// //                                                 <img
// //                                                     src={imgUrl}
// //                                                     alt={colour}
// //                                                     className="w-full h-full object-cover object-top"
// //                                                 />
// //                                             </button>
// //                                         );
// //                                     })}
// //                                 </div>
// //                             </div>
// //                         )}

// //                         {/* ── Sizes ── */}
// //                         <div>
// //                             <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">
// //                                 Size
// //                             </p>
// //                             <div className="flex flex-wrap gap-2">
// //                                 {sizesForColour.map(size => {
// //                                     const variant = product.variants?.find(
// //                                         v => v.size === size && v.colour === displayColour
// //                                     );
// //                                     const outOfStock = variant ? variant.stockQty === 0 : false;
// //                                     const isActive = selectedSize === size;

// //                                     return (
// //                                         <button
// //                                             key={size}
// //                                             disabled={outOfStock}
// //                                             onClick={() => {
// //                                                 setSelectedSize(size);
// //                                                 setSizeError(false);
// //                                             }}
// //                                             className={`w-10 h-10 rounded-full text-[12px] font-semibold
// //                         border cursor-pointer transition-all flex items-center justify-center
// //                         ${outOfStock
// //                                                     ? "border-gray-100 text-gray-300 cursor-not-allowed line-through bg-white"
// //                                                     : isActive
// //                                                         ? "border-gray-900 bg-gray-900 text-white"
// //                                                         : "border-gray-300 text-gray-700 bg-white hover:border-gray-600"
// //                                                 }`}
// //                                         >
// //                                             {size}
// //                                         </button>
// //                                     );
// //                                 })}
// //                             </div>
// //                             {sizeError && (
// //                                 <p className="text-[11px] text-red-500 mt-2 m-0 font-medium">
// //                                     Please select a size
// //                                 </p>
// //                             )}
// //                         </div>

// //                         {/* Short description */}
// //                         {product.shortDescription && (
// //                             <p className="text-[13px] text-gray-600 leading-relaxed m-0">
// //                                 {product.shortDescription}
// //                             </p>
// //                         )}

// //                         {/* ── Action row ── */}
// //                         <div className="flex items-center gap-2 flex-wrap">
// //                             {/* Wishlist */}
// //                             <button
// //                                 onClick={() => setWished(v => !v)}
// //                                 className="w-10 h-10 rounded border border-gray-300 flex items-center
// //                   justify-center cursor-pointer bg-white hover:border-gray-600
// //                   transition-colors shrink-0"
// //                             >
// //                                 <svg width="16" height="16" viewBox="0 0 24 24"
// //                                     fill={wished ? "#ee7361" : "none"}
// //                                     stroke={wished ? "#ee7361" : "#555"}
// //                                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //                                     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
// //                                 </svg>
// //                             </button>

// //                             {/* Qty stepper */}
// //                             <div className="flex items-center border border-gray-300 rounded overflow-hidden shrink-0">
// //                                 <button
// //                                     onClick={() => setQty(q => Math.max(1, q - 1))}
// //                                     className="w-9 h-10 flex items-center justify-center text-gray-600
// //                     bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]
// //                     transition-colors"
// //                                 >
// //                                     −
// //                                 </button>
// //                                 <span className="w-8 text-center text-[13px] font-semibold text-gray-900
// //                   border-l border-r border-gray-300 h-10 flex items-center justify-center">
// //                                     {qty}
// //                                 </span>
// //                                 <button
// //                                     onClick={() => setQty(q => q + 1)}
// //                                     className="w-9 h-10 flex items-center justify-center text-gray-600
// //                     bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]
// //                     transition-colors"
// //                                 >
// //                                     +
// //                                 </button>
// //                             </div>

// //                             {/* BUY NOW */}
// //                             <button
// //                                 onClick={handleBuyNow}
// //                                 disabled={isOutOfStock}
// //                                 className={`flex-1 min-w-[100px] h-10 text-[12px] font-bold uppercase
// //                   tracking-widest border-none rounded cursor-pointer transition-all
// //                   ${isOutOfStock
// //                                         ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                                         : "bg-gray-900 text-white hover:bg-[#ee7361]"
// //                                     }`}
// //                             >
// //                                 Buy Now
// //                             </button>

// //                             <button
// //                                 onClick={handleAddToCart}
// //                                 disabled={isAdding}
// //                                 className="w-full h-[48px] bg-black text-white text-[13px] font-bold
// //           uppercase tracking-widest border-none cursor-pointer
// //           hover:bg-gray-800 transition-colors disabled:opacity-60"
// //                             >
// //                                 {isAdding ? "Adding..." : "Add to Cart"}
// //                             </button>

// //                             {/* Modal */}
// //                             <AddToCartModal
// //                                 isOpen={modalOpen}
// //                                 onClose={() => setModalOpen(false)}
// //                                 product={addedProduct}
// //                                 variant={addedVariant}
// //                                 cartSubtotal={cartSubtotal}
// //                             />
// //                         </div>

// //                         {/* Low stock warning */}
// //                         {activeVariant && activeVariant.stockQty > 0 && activeVariant.stockQty <= 5 && (
// //                             <p className="text-[12px] font-bold text-orange-500 m-0 -mt-2">
// //                                 Only {activeVariant.stockQty} left in stock!
// //                             </p>
// //                         )}

// //                         {/* ── Size Guide | Delivery & Return ── */}
// //                         <div className="flex items-center gap-0 border-t border-gray-100 pt-4">
// //                             <button className="text-[12px] font-semibold text-gray-700 bg-transparent
// //                 border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
// //                                 Size Guide
// //                             </button>
// //                             <span className="text-gray-300 mx-3">|</span>
// //                             <button className="text-[12px] font-semibold text-gray-700 bg-transparent
// //                 border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
// //                                 Delivery &amp; Return
// //                             </button>
// //                         </div>

// //                         {/* ── Product meta ── */}
// //                         <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
// //                             <div>
// //                                 <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                                     Country of Origin
// //                                 </span>
// //                                 <p className="text-[12px] text-gray-700 m-0 mt-0.5">India</p>
// //                             </div>

// //                             <div>
// //                                 <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                                     Marketed and distributed by
// //                                 </span>
// //                                 <p className="text-[12px] text-gray-700 m-0 mt-0.5 leading-relaxed">
// //                                     {product.brand}<br />
// //                                     {typeof product.category === "object"
// //                                         ? product.category.name : product.category}
// //                                 </p>
// //                             </div>

// //                             {/* Cloth details */}
// //                             {product.clothDetails?.material && (
// //                                 <div className="flex flex-wrap gap-x-6 gap-y-2">
// //                                     {[
// //                                         ["Material", product.clothDetails.material],
// //                                         ["Fit", product.clothDetails.fit],
// //                                         ["Sleeve", product.clothDetails.sleeve],
// //                                         ["Wash Care", product.clothDetails.washCare],
// //                                     ].filter(([, v]) => v).map(([label, value]) => (
// //                                         <div key={label}>
// //                                             <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
// //                                                 {label}
// //                                             </span>
// //                                             <p className="text-[12px] font-medium text-gray-700 m-0 mt-0.5">
// //                                                 {value}
// //                                             </p>
// //                                         </div>
// //                                     ))}
// //                                 </div>
// //                             )}

// //                             {/* Description */}
// //                             {product.description && (
// //                                 <div className="border-t border-gray-100 pt-3">
// //                                     <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                                         Description
// //                                     </span>
// //                                     <p className="text-[12px] text-gray-600 leading-relaxed m-0 mt-1.5
// //                     line-clamp-4">
// //                                         {product.description}
// //                                     </p>
// //                                 </div>
// //                             )}
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default ProductDetail;



// // // pages/ProductDetail.jsx
// // import { useState } from "react";
// // import { useParams, Link, useNavigate } from "react-router-dom";
// // import { useGetProductDetailQuery } from "./productApiSlice";
// // import { useAddToCartMutation, useGetCartQuery } from "../addtoCart/addtocartapislice";
// // // import { useAddToCartMutation, useGetCartQuery } from "../auth/addtoCart/addtocartapislice";
// // import { useCheckWishlistQuery, useAddToWishlistMutation, useRemoveFromWishlistMutation, } from "../wishlists/wishlistApiSlice";
// // // import {
// // //   useCheckWishlistQuery,
// // //   useAddToWishlistMutation,
// // //   useRemoveFromWishlistMutation,
// // // } from "../wishlist/wishlistApiSlice";
// // import AddToCartModal from "../addtoCart/AddToCartModal";
// // import { getAuthFromCookie } from "../../utils/authCookies";

// // // ── Skeleton ──────────────────────────────────────────────────────────
// // const DetailSkeleton = () => (
// //     <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-6 animate-pulse">
// //         <div className="h-3 bg-gray-200 rounded w-64 mb-6" />
// //         <div className="flex flex-col lg:flex-row gap-10">
// //             <div className="w-full lg:w-[55%]">
// //                 <div className="bg-gray-200 rounded" style={{ aspectRatio: "3/4" }} />
// //                 <div className="flex gap-3 mt-3">
// //                     {[1, 2, 3, 4].map(i => (
// //                         <div key={i} className="w-[70px] h-[85px] bg-gray-200 rounded" />
// //                     ))}
// //                 </div>
// //             </div>
// //             <div className="flex-1 flex flex-col gap-4 pt-2">
// //                 <div className="h-6 bg-gray-200 rounded w-3/4" />
// //                 <div className="h-5 bg-gray-200 rounded w-1/3" />
// //                 <div className="h-4 bg-gray-200 rounded w-1/4" />
// //                 <div className="h-4 bg-gray-200 rounded w-full mt-4" />
// //                 <div className="flex gap-2 mt-2">
// //                     {[1, 2, 3, 4, 5].map(i => (
// //                         <div key={i} className="h-8 w-10 bg-gray-200 rounded-full" />
// //                     ))}
// //                 </div>
// //                 <div className="flex gap-3 mt-4">
// //                     <div className="h-11 flex-1 bg-gray-200 rounded" />
// //                     <div className="h-11 flex-1 bg-gray-200 rounded" />
// //                 </div>
// //             </div>
// //         </div>
// //     </div>
// // );

// // // ── Main Product Detail ───────────────────────────────────────────────
// // const ProductDetail = () => {
// //     const { id } = useParams();
// //     const navigate = useNavigate();

// //     const { data, isLoading, error } = useGetProductDetailQuery(id);
// //     const product = data?.data?.product;

// //     const [activeImg, setActiveImg] = useState(0);
// //     const [selectedColour, setSelectedColour] = useState("");
// //     const [selectedSize, setSelectedSize] = useState("");
// //     const [qty, setQty] = useState(1);
// //     const [sizeError, setSizeError] = useState(false);
// //     const [modalOpen, setModalOpen] = useState(false);
// //     const [addedProduct, setAddedProduct] = useState(null);
// //     const [addedVariant, setAddedVariant] = useState(null);

// //     const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();
// //     const { data: cartData } = useGetCartQuery();

// //     // ── Wishlist ──────────────────────────────────────────────────
// //     const auth = getAuthFromCookie();
// //     const isLoggedIn = !!auth?.accessToken;

// //     const { data: wishlistCheck } = useCheckWishlistQuery(id, {
// //         skip: !isLoggedIn, // only check if logged in
// //     });
// //     const isWishlisted = wishlistCheck?.data?.isWishlisted || false;

// //     const [addToWishlist, { isLoading: isWishlisting }] = useAddToWishlistMutation();
// //     const [removeFromWishlist, { isLoading: isUnwishlisting }] = useRemoveFromWishlistMutation();

// //     const handleWishlist = async (e) => {
// //         e.preventDefault();

// //         // Not logged in → go to login
// //         if (!isLoggedIn) {
// //             navigate("/login");
// //             return;
// //         }

// //         try {
// //             if (isWishlisted) {
// //                 await removeFromWishlist(id).unwrap();
// //             } else {
// //                 await addToWishlist(id).unwrap();
// //             }
// //         } catch (err) {
// //             console.error("Wishlist action failed", err);
// //         }
// //     };
// //     // ─────────────────────────────────────────────────────────────

// //     if (isLoading) return <DetailSkeleton />;

// //     if (error || !product) return (
// //         <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-6">
// //             <p className="text-[16px] font-semibold text-gray-500 m-0">Product not found</p>
// //             <Link to="/"
// //                 className="px-5 py-2.5 bg-gray-900 text-white text-[12px] font-bold
// //           uppercase tracking-widest rounded no-underline hover:bg-[#ee7361] transition-colors">
// //                 Back to Home
// //             </Link>
// //         </div>
// //     );

// //     // ── Derived data ──
// //     const sortedImages = [...(product.images || [])].sort((a, b) =>
// //         a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
// //     );

// //     const displayColour = selectedColour || product.availableColours?.[0] || "";
// //     const displayMrp = product.mrp;
// //     const displayPrice = product.minPrice ?? product.mrp;
// //     const discount = displayMrp && displayPrice
// //         ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
// //         : 0;
// //     const isInStock = product.totalStock > 0;

// //     const sizesForColour = product.variants
// //         ?.filter(v => v.colour === displayColour && v.status === "active")
// //         .map(v => v.size) || product.availableSizes || [];

// //     const activeVariant = product.variants?.find(
// //         v => v.size === selectedSize && v.colour === displayColour
// //     );

// //     const isOutOfStock = activeVariant
// //         ? activeVariant.stockQty === 0
// //         : !isInStock;

// //     const categoryName = typeof product.category === "object"
// //         ? product.category.name
// //         : product.category || "";

// //     const categorySlug = typeof product.category === "object"
// //         ? product.category.slug
// //         : (product.category || "").toLowerCase();

// //     // ── Add to Cart ──
// //     const handleAddToCart = async () => {
// //         // ── Check token first ──
// //         if (!isLoggedIn) {
// //             navigate("/login");
// //             return;
// //         }

// //         if (!selectedSize) { setSizeError(true); return; }
// //         if (!activeVariant) return;

// //         try {
// //             await addToCart({
// //                 productId: product._id,
// //                 variantId: activeVariant._id,
// //                 quantity: qty,
// //             }).unwrap();

// //             setAddedProduct(product);
// //             setAddedVariant(activeVariant);
// //             setModalOpen(true);
// //         } catch (err) {
// //             console.error("Add to cart failed", err);
// //         }
// //     };

// //     // ── Buy Now ──
// //     // Replace handleBuyNow in ProductDetail.jsx
// //     const handleBuyNow = async () => {
// //         // Check token first
// //         if (!isLoggedIn) {
// //             navigate("/login");
// //             return;
// //         }

// //         if (!selectedSize) { setSizeError(true); return; }
// //         if (!activeVariant) return;

// //         setSizeError(false);

// //         try {
// //             // Add to cart first then go to checkout
// //             await addToCart({
// //                 productId: product._id,
// //                 variantId: activeVariant._id,
// //                 quantity: qty,
// //             }).unwrap();

// //             navigate("/checkout"); // ← goes to checkout page
// //         } catch (err) {
// //             console.error("Buy now failed", err);
// //         }
// //     };

// //     const cartSubtotal = cartData?.data?.items?.reduce(
// //         (sum, item) => sum + item.price * item.quantity, 0
// //     ) || 0;

// //     return (
// //         <div className="min-h-screen bg-white">
// //             <div className="max-w-[1100px] mx-auto px-4 sm:px-8">

// //                 {/* ── Breadcrumb ── */}
// //                 <nav className="flex items-center gap-1 text-[11px] text-gray-400 py-3 flex-wrap">
// //                     <Link to="/" className="hover:text-gray-700 no-underline transition-colors">
// //                         Home
// //                     </Link>
// //                     <span className="text-gray-300 mx-0.5">›</span>
// //                     {categoryName && (
// //                         <>
// //                             <Link to={`/${categorySlug}`}
// //                                 className="hover:text-gray-700 no-underline transition-colors capitalize">
// //                                 {categoryName}
// //                             </Link>
// //                             <span className="text-gray-300 mx-0.5">›</span>
// //                         </>
// //                     )}
// //                     <span className="text-gray-700 font-medium truncate max-w-[200px] sm:max-w-none">
// //                         {product.name}
// //                     </span>
// //                 </nav>

// //                 {/* ── Main layout ── */}
// //                 <div className="flex flex-col lg:flex-row gap-8 xl:gap-14 pb-16">

// //                     {/* ═══ LEFT — Images ═══ */}
// //                     <div className="w-full lg:w-[52%]">

// //                         {/* Main image */}
// //                         <div
// //                             className="relative overflow-hidden bg-[#f6f6f4] rounded"
// //                             style={{ aspectRatio: "3/4" }}
// //                         >
// //                             <img
// //                                 src={sortedImages[activeImg]?.url || ""}
// //                                 alt={product.name}
// //                                 className="w-full h-full object-cover object-top transition-opacity duration-300"
// //                             />

// //                             {/* ── Wishlist heart icon on image ── */}
// //                             <button
// //                                 onClick={handleWishlist}
// //                                 disabled={isWishlisting || isUnwishlisting}
// //                                 className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90
// //                   flex items-center justify-center shadow-md border border-gray-100
// //                   cursor-pointer hover:scale-110 transition-all duration-200 z-10
// //                   disabled:opacity-60"
// //                             >
// //                                 <svg
// //                                     width="17" height="17" viewBox="0 0 24 24"
// //                                     fill={isWishlisted ? "#ee7361" : "none"}
// //                                     stroke={isWishlisted ? "#ee7361" : "#555"}
// //                                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
// //                                 >
// //                                     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
// //                                 </svg>
// //                             </button>

// //                             {/* Prev / Next arrows */}
// //                             {sortedImages.length > 1 && (
// //                                 <>
// //                                     <button
// //                                         onClick={() => setActiveImg(i => (i - 1 + sortedImages.length) % sortedImages.length)}
// //                                         className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
// //                       bg-white shadow border border-gray-200 flex items-center justify-center
// //                       cursor-pointer hover:shadow-md transition-all z-10"
// //                                     >
// //                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
// //                                             stroke="#555" strokeWidth="2.5">
// //                                             <path d="M15 18l-6-6 6-6" />
// //                                         </svg>
// //                                     </button>
// //                                     <button
// //                                         onClick={() => setActiveImg(i => (i + 1) % sortedImages.length)}
// //                                         className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
// //                       bg-white shadow border border-gray-200 flex items-center justify-center
// //                       cursor-pointer hover:shadow-md transition-all z-10"
// //                                     >
// //                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
// //                                             stroke="#555" strokeWidth="2.5">
// //                                             <path d="M9 18l6-6-6-6" />
// //                                         </svg>
// //                                     </button>
// //                                 </>
// //                             )}
// //                         </div>

// //                         {/* Thumbnail strip */}
// //                         {sortedImages.length > 1 && (
// //                             <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
// //                                 {sortedImages.map((img, i) => (
// //                                     <button
// //                                         key={i}
// //                                         onClick={() => setActiveImg(i)}
// //                                         className={`shrink-0 overflow-hidden rounded border-[1.5px] cursor-pointer
// //                       p-0 bg-transparent transition-all
// //                       ${activeImg === i
// //                                                 ? "border-gray-900"
// //                                                 : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
// //                                             }`}
// //                                         style={{ width: 70, height: 85 }}
// //                                     >
// //                                         <img
// //                                             src={img.url}
// //                                             alt={`View ${i + 1}`}
// //                                             className="w-full h-full object-cover object-top"
// //                                         />
// //                                     </button>
// //                                 ))}
// //                             </div>
// //                         )}
// //                     </div>

// //                     {/* ═══ RIGHT — Info ═══ */}
// //                     <div className="w-full lg:w-[48%] flex flex-col gap-5 lg:pt-2">

// //                         {/* Tags */}
// //                         <div className="flex gap-1.5 flex-wrap -mb-2">
// //                             {product.isFeatured && (
// //                                 <span className="text-[9px] font-bold uppercase tracking-widest
// //                   bg-[#ee7361] text-white px-2 py-[3px] rounded-sm">
// //                                     Featured
// //                                 </span>
// //                             )}
// //                             {product.tags?.map(tag => (
// //                                 <span key={tag}
// //                                     className="text-[9px] font-bold uppercase tracking-widest
// //                     bg-gray-900 text-white px-2 py-[3px] rounded-sm">
// //                                     {tag}
// //                                 </span>
// //                             ))}
// //                         </div>

// //                         {/* Product name */}
// //                         <h1
// //                             className="m-0 text-gray-900 font-semibold leading-snug"
// //                             style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
// //                         >
// //                             {product.name}
// //                         </h1>

// //                         {/* Price + stock */}
// //                         <div className="flex flex-col gap-1">
// //                             <div className="flex items-baseline gap-3 flex-wrap">
// //                                 <span className="text-[18px] font-semibold text-gray-900">
// //                                     MRP ₹{displayMrp?.toLocaleString("en-IN")}.00
// //                                 </span>
// //                                 {discount > 0 && (
// //                                     <>
// //                                         <span className="text-[14px] text-gray-400 line-through">
// //                                             ₹{displayPrice?.toLocaleString("en-IN")}
// //                                         </span>
// //                                         <span className="text-[13px] font-bold text-green-600">
// //                                             {discount}% OFF
// //                                         </span>
// //                                     </>
// //                                 )}
// //                             </div>
// //                             <div className="flex items-center gap-4">
// //                                 <span className="text-[11px] text-gray-400">
// //                                     (Inclusive of All Taxes)
// //                                 </span>
// //                                 <div className="flex items-center gap-1.5">
// //                                     <span
// //                                         className="w-2 h-2 rounded-full"
// //                                         style={{ backgroundColor: isInStock ? "#22c55e" : "#ef4444" }}
// //                                     />
// //                                     <span className={`text-[12px] font-medium
// //                     ${isInStock ? "text-green-600" : "text-red-500"}`}>
// //                                         {isInStock ? "In stock" : "Out of stock"}
// //                                     </span>
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         {/* Colours */}
// //                         {product.availableColours?.length > 0 && (
// //                             <div>
// //                                 <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">
// //                                     Colors
// //                                 </p>
// //                                 <div className="flex gap-2 flex-wrap">
// //                                     {product.availableColours.map((colour, idx) => {
// //                                         const imgUrl = sortedImages[idx]?.url || sortedImages[0]?.url || "";
// //                                         const isActive = displayColour === colour;
// //                                         return (
// //                                             <button
// //                                                 key={colour}
// //                                                 onClick={() => {
// //                                                     setSelectedColour(colour);
// //                                                     setSelectedSize("");
// //                                                     setActiveImg(idx < sortedImages.length ? idx : 0);
// //                                                 }}
// //                                                 title={colour}
// //                                                 className={`overflow-hidden rounded cursor-pointer p-0 bg-transparent
// //                           border-2 transition-all shrink-0
// //                           ${isActive
// //                                                         ? "border-gray-900"
// //                                                         : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
// //                                                     }`}
// //                                                 style={{ width: 56, height: 68 }}
// //                                             >
// //                                                 <img
// //                                                     src={imgUrl}
// //                                                     alt={colour}
// //                                                     className="w-full h-full object-cover object-top"
// //                                                 />
// //                                             </button>
// //                                         );
// //                                     })}
// //                                 </div>
// //                             </div>
// //                         )}

// //                         {/* Sizes */}
// //                         <div>
// //                             <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">Size</p>
// //                             <div className="flex flex-wrap gap-2">
// //                                 {sizesForColour.map(size => {
// //                                     const variant = product.variants?.find(
// //                                         v => v.size === size && v.colour === displayColour
// //                                     );
// //                                     const outOfStock = variant ? variant.stockQty === 0 : false;
// //                                     const isActive = selectedSize === size;
// //                                     return (
// //                                         <button
// //                                             key={size}
// //                                             disabled={outOfStock}
// //                                             onClick={() => { setSelectedSize(size); setSizeError(false); }}
// //                                             className={`w-10 h-10 rounded-full text-[12px] font-semibold
// //                         border cursor-pointer transition-all flex items-center justify-center
// //                         ${outOfStock
// //                                                     ? "border-gray-100 text-gray-300 cursor-not-allowed line-through bg-white"
// //                                                     : isActive
// //                                                         ? "border-gray-900 bg-gray-900 text-white"
// //                                                         : "border-gray-300 text-gray-700 bg-white hover:border-gray-600"
// //                                                 }`}
// //                                         >
// //                                             {size}
// //                                         </button>
// //                                     );
// //                                 })}
// //                             </div>
// //                             {sizeError && (
// //                                 <p className="text-[11px] text-red-500 mt-2 m-0 font-medium">
// //                                     Please select a size
// //                                 </p>
// //                             )}
// //                         </div>

// //                         {/* Short description */}
// //                         {product.shortDescription && (
// //                             <p className="text-[13px] text-gray-600 leading-relaxed m-0">
// //                                 {product.shortDescription}
// //                             </p>
// //                         )}

// //                         {/* ── Action row ── */}
// //                         <div className="flex flex-col gap-3">

// //                             {/* Qty stepper + Buy Now row */}
// //                             <div className="flex items-center gap-2 flex-wrap">

// //                                 {/* Qty stepper */}
// //                                 <div className="flex items-center border border-gray-300 rounded overflow-hidden shrink-0">
// //                                     <button
// //                                         onClick={() => setQty(q => Math.max(1, q - 1))}
// //                                         className="w-9 h-10 flex items-center justify-center text-gray-600
// //                       bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]"
// //                                     >
// //                                         −
// //                                     </button>
// //                                     <span className="w-8 text-center text-[13px] font-semibold text-gray-900
// //                     border-l border-r border-gray-300 h-10 flex items-center justify-center">
// //                                         {qty}
// //                                     </span>
// //                                     <button
// //                                         onClick={() => setQty(q => q + 1)}
// //                                         className="w-9 h-10 flex items-center justify-center text-gray-600
// //                       bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]"
// //                                     >
// //                                         +
// //                                     </button>
// //                                 </div>

// //                                 {/* BUY NOW — token check inside */}
// //                                 <button
// //                                     onClick={handleBuyNow}
// //                                     disabled={isOutOfStock}
// //                                     className={`flex-1 min-w-[100px] h-10 text-[12px] font-bold uppercase
// //                     tracking-widest border-none rounded cursor-pointer transition-all
// //                     ${isOutOfStock
// //                                             ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                                             : "bg-gray-900 text-white hover:bg-[#ee7361]"
// //                                         }`}
// //                                 >
// //                                     Buy Now
// //                                 </button>
// //                             </div>

// //                             {/* ADD TO CART — token check inside */}
// //                             <button
// //                                 onClick={handleAddToCart}
// //                                 disabled={isAdding || isOutOfStock}
// //                                 className={`w-full h-[48px] text-[13px] font-bold uppercase tracking-widest
// //                   border-none cursor-pointer transition-colors
// //                   ${isOutOfStock
// //                                         ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                                         : isAdding
// //                                             ? "bg-gray-800 text-white opacity-70 cursor-not-allowed"
// //                                             : "bg-black text-white hover:bg-[#ee7361]"
// //                                     }`}
// //                             >
// //                                 {isOutOfStock ? "Out of Stock" : isAdding ? "Adding..." : "Add to Cart"}
// //                             </button>

// //                         </div>

// //                         {/* Modal */}
// //                         <AddToCartModal
// //                             isOpen={modalOpen}
// //                             onClose={() => setModalOpen(false)}
// //                             product={addedProduct}
// //                             variant={addedVariant}
// //                             cartSubtotal={cartSubtotal}
// //                         />

// //                         {/* Low stock warning */}
// //                         {activeVariant && activeVariant.stockQty > 0 && activeVariant.stockQty <= 5 && (
// //                             <p className="text-[12px] font-bold text-orange-500 m-0 -mt-2">
// //                                 Only {activeVariant.stockQty} left in stock!
// //                             </p>
// //                         )}

// //                         {/* Size Guide | Delivery & Return */}
// //                         <div className="flex items-center gap-0 border-t border-gray-100 pt-4">
// //                             <button className="text-[12px] font-semibold text-gray-700 bg-transparent
// //                 border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
// //                                 Size Guide
// //                             </button>
// //                             <span className="text-gray-300 mx-3">|</span>
// //                             <button className="text-[12px] font-semibold text-gray-700 bg-transparent
// //                 border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
// //                                 Delivery &amp; Return
// //                             </button>
// //                         </div>

// //                         {/* Product meta */}
// //                         <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
// //                             <div>
// //                                 <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                                     Country of Origin
// //                                 </span>
// //                                 <p className="text-[12px] text-gray-700 m-0 mt-0.5">India</p>
// //                             </div>
// //                             <div>
// //                                 <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                                     Marketed and distributed by
// //                                 </span>
// //                                 <p className="text-[12px] text-gray-700 m-0 mt-0.5 leading-relaxed">
// //                                     {product.brand}<br />
// //                                     {typeof product.category === "object"
// //                                         ? product.category.name : product.category}
// //                                 </p>
// //                             </div>

// //                             {product.clothDetails?.material && (
// //                                 <div className="flex flex-wrap gap-x-6 gap-y-2">
// //                                     {[
// //                                         ["Material", product.clothDetails.material],
// //                                         ["Fit", product.clothDetails.fit],
// //                                         ["Sleeve", product.clothDetails.sleeve],
// //                                         ["Wash Care", product.clothDetails.washCare],
// //                                     ].filter(([, v]) => v).map(([label, value]) => (
// //                                         <div key={label}>
// //                                             <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
// //                                                 {label}
// //                                             </span>
// //                                             <p className="text-[12px] font-medium text-gray-700 m-0 mt-0.5">
// //                                                 {value}
// //                                             </p>
// //                                         </div>
// //                                     ))}
// //                                 </div>
// //                             )}

// //                             {product.description && (
// //                                 <div className="border-t border-gray-100 pt-3">
// //                                     <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                                         Description
// //                                     </span>
// //                                     <p className="text-[12px] text-gray-600 leading-relaxed m-0 mt-1.5 line-clamp-4">
// //                                         {product.description}
// //                                     </p>
// //                                 </div>
// //                             )}
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default ProductDetail;

// // pages/ProductDetail.jsx
// import { useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { useGetProductDetailQuery } from "./productApiSlice";
// import { useAddToCartMutation, useGetCartQuery } from "../addtoCart/addtocartapislice";
// import {
//     useCheckWishlistQuery,
//     useAddToWishlistMutation,
//     useRemoveFromWishlistMutation,
// } from "../wishlists/wishlistApiSlice";
// import AddToCartModal from "../addtoCart/AddToCartModal";
// import { getAuthFromCookie } from "../../utils/authCookies";

// // ── Skeleton ──────────────────────────────────────────────────────────
// const DetailSkeleton = () => (
//     <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-6 animate-pulse">
//         <div className="h-3 bg-gray-200 rounded w-64 mb-6" />
//         <div className="flex flex-col lg:flex-row gap-10">
//             <div className="w-full lg:w-[55%]">
//                 <div className="bg-gray-200 rounded" style={{ aspectRatio: "3/4" }} />
//                 <div className="flex gap-3 mt-3">
//                     {[1, 2, 3, 4].map(i => (
//                         <div key={i} className="w-[70px] h-[85px] bg-gray-200 rounded" />
//                     ))}
//                 </div>
//             </div>
//             <div className="flex-1 flex flex-col gap-4 pt-2">
//                 <div className="h-6 bg-gray-200 rounded w-3/4" />
//                 <div className="h-5 bg-gray-200 rounded w-1/3" />
//                 <div className="h-4 bg-gray-200 rounded w-1/4" />
//                 <div className="h-4 bg-gray-200 rounded w-full mt-4" />
//                 <div className="flex gap-2 mt-2">
//                     {[1, 2, 3, 4, 5].map(i => (
//                         <div key={i} className="h-8 w-10 bg-gray-200 rounded-full" />
//                     ))}
//                 </div>
//                 <div className="flex gap-3 mt-4">
//                     <div className="h-11 flex-1 bg-gray-200 rounded" />
//                     <div className="h-11 flex-1 bg-gray-200 rounded" />
//                 </div>
//             </div>
//         </div>
//     </div>
// );

// // ── Variant Drawer (slides from right) ───────────────────────────────
// const VariantDrawer = ({
//     isOpen,
//     onClose,
//     product,
//     displayColour,
//     sizesForColour,
//     onConfirm,
//     isAdding,
// }) => {
//     const [drawerSize, setDrawerSize] = useState("");
//     const [drawerError, setDrawerError] = useState(false);

//     const sortedImages = [...(product?.images || [])].sort((a, b) =>
//         a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
//     );
//     const primaryImage = sortedImages[0]?.url || "";

//     const displayMrp = product?.mrp;
//     const displayPrice = product?.minPrice ?? product?.mrp;
//     const discount =
//         displayMrp && displayPrice
//             ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
//             : 0;

//     const handleContinue = () => {
//         if (!drawerSize) {
//             setDrawerError(true);
//             return;
//         }
//         const variant = product?.variants?.find(
//             v => v.size === drawerSize && v.colour === displayColour
//         );
//         onConfirm(drawerSize, variant);
//     };

//     // Reset when drawer opens
//     const handleClose = () => {
//         setDrawerSize("");
//         setDrawerError(false);
//         onClose();
//     };

//     return (
//         <>
//             {/* Backdrop */}
//             <div
//                 onClick={handleClose}
//                 className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300
//           ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
//             />

//             {/* Drawer panel */}
//             <div
//                 className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-50
//           shadow-2xl flex flex-col transition-transform duration-300 ease-in-out
//           ${isOpen ? "translate-x-0" : "translate-x-full"}`}
//             >
//                 {/* Header */}
//                 <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                     <h2 className="text-[15px] font-bold text-gray-900 m-0 uppercase tracking-wider">
//                         Select variant
//                     </h2>
//                     <button
//                         onClick={handleClose}
//                         className="w-8 h-8 flex items-center justify-center rounded-full
//               bg-gray-100 hover:bg-gray-200 border-none cursor-pointer transition-colors"
//                     >
//                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
//                             stroke="#555" strokeWidth="2.5" strokeLinecap="round">
//                             <path d="M18 6L6 18M6 6l12 12" />
//                         </svg>
//                     </button>
//                 </div>

//                 {/* Product summary card */}
//                 <div className="flex items-center gap-4 px-5 py-4 bg-gray-50 border-b border-gray-100">
//                     {/* Thumbnail */}
//                     <div className="w-[64px] h-[78px] rounded overflow-hidden shrink-0 bg-[#f0ede8]">
//                         <img
//                             src={primaryImage}
//                             alt={product?.name}
//                             className="w-full h-full object-cover object-top"
//                         />
//                     </div>
//                     {/* Info */}
//                     <div className="flex flex-col gap-0.5">
//                         <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
//                             {product?.brand}
//                         </span>
//                         <p className="text-[13px] font-semibold text-gray-900 m-0 leading-snug
//               line-clamp-2">
//                             {product?.name}
//                         </p>
//                         <div className="flex items-baseline gap-2 mt-1 flex-wrap">
//                             {discount > 0 ? (
//                                 <>
//                                     <span className="text-[13px] text-gray-400 line-through">
//                                         ₹{displayMrp?.toLocaleString("en-IN")}
//                                     </span>
//                                     <span className="text-[15px] font-bold text-gray-900">
//                                         ₹{displayPrice?.toLocaleString("en-IN")}
//                                     </span>
//                                     <span className="text-[11px] font-bold text-green-600">
//                                         {discount}% OFF
//                                     </span>
//                                 </>
//                             ) : (
//                                 <span className="text-[15px] font-bold text-gray-900">
//                                     ₹{displayMrp?.toLocaleString("en-IN")}
//                                 </span>
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Size selection */}
//                 <div className="flex-1 overflow-y-auto px-5 py-5">
//                     <p className="text-[12px] font-bold uppercase tracking-widest text-gray-500 mb-3 m-0">
//                         Select Size
//                     </p>

//                     <div className="flex flex-wrap gap-2.5">
//                         {sizesForColour.map(size => {
//                             const variant = product?.variants?.find(
//                                 v => v.size === size && v.colour === displayColour
//                             );
//                             const outOfStock = variant ? variant.stockQty === 0 : false;
//                             const isActive = drawerSize === size;

//                             return (
//                                 <button
//                                     key={size}
//                                     disabled={outOfStock}
//                                     onClick={() => {
//                                         setDrawerSize(size);
//                                         setDrawerError(false);
//                                     }}
//                                     className={`min-w-[52px] h-11 px-3 rounded-lg text-[13px] font-semibold
//                     border-2 cursor-pointer transition-all flex items-center justify-center
//                     ${outOfStock
//                                             ? "border-gray-100 text-gray-300 cursor-not-allowed line-through bg-white"
//                                             : isActive
//                                                 ? "border-gray-900 bg-gray-900 text-white shadow-md"
//                                                 : "border-gray-200 text-gray-700 bg-white hover:border-gray-500"
//                                         }`}
//                                 >
//                                     {size}
//                                 </button>
//                             );
//                         })}
//                     </div>

//                     {drawerError && (
//                         <p className="text-[11px] text-red-500 mt-3 m-0 font-medium">
//                             Please select a size to continue
//                         </p>
//                     )}

//                     {/* Low stock hint */}
//                     {drawerSize && (() => {
//                         const v = product?.variants?.find(
//                             x => x.size === drawerSize && x.colour === displayColour
//                         );
//                         return v && v.stockQty > 0 && v.stockQty <= 5 ? (
//                             <p className="text-[11px] font-bold text-orange-500 mt-3 m-0">
//                                 Only {v.stockQty} left in stock!
//                             </p>
//                         ) : null;
//                     })()}
//                 </div>

//                 {/* Footer — Continue button */}
//                 <div className="px-5 py-4 border-t border-gray-100">
//                     <button
//                         onClick={handleContinue}
//                         disabled={isAdding}
//                         className={`w-full h-12 text-[13px] font-bold uppercase tracking-widest
//               border-none rounded cursor-pointer transition-all
//               ${isAdding
//                                 ? "bg-gray-800 text-white opacity-70 cursor-not-allowed"
//                                 : drawerSize
//                                     ? "bg-gray-900 text-white hover:bg-[#ee7361]"
//                                     : "bg-gray-300 text-gray-500 cursor-not-allowed"
//                             }`}
//                     >
//                         {isAdding ? "Adding…" : "Continue"}
//                     </button>
//                 </div>
//             </div>
//         </>
//     );
// };

// // ── Main Product Detail ───────────────────────────────────────────────
// const ProductDetail = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();

//     const { data, isLoading, error } = useGetProductDetailQuery(id);
// const product = data?.data?.product ?? data?.data?.products?.[0];

//     const [activeImg, setActiveImg] = useState(0);
//     const [selectedColour, setSelectedColour] = useState("");
//     const [selectedSize, setSelectedSize] = useState("");
//     const [qty, setQty] = useState(1);
//     const [sizeError, setSizeError] = useState(false);
//     const [modalOpen, setModalOpen] = useState(false);
//     const [addedProduct, setAddedProduct] = useState(null);
//     const [addedVariant, setAddedVariant] = useState(null);

//     // ── Variant Drawer state ──────────────────────────────────────────
//     const [drawerOpen, setDrawerOpen] = useState(false);

//     const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();
//     const { data: cartData } = useGetCartQuery();

//     // ── Wishlist ──────────────────────────────────────────────────────
//     const auth = getAuthFromCookie();
//     const isLoggedIn = !!auth?.accessToken;

//     const { data: wishlistCheck } = useCheckWishlistQuery(id, {
//         skip: !isLoggedIn,
//     });
//     const isWishlisted = wishlistCheck?.data?.isWishlisted || false;

//     const [addToWishlist, { isLoading: isWishlisting }] = useAddToWishlistMutation();
//     const [removeFromWishlist, { isLoading: isUnwishlisting }] = useRemoveFromWishlistMutation();

//     const handleWishlist = async (e) => {
//         e.preventDefault();
//         if (!isLoggedIn) { navigate("/login"); return; }
//         try {
//             if (isWishlisted) {
//                 await removeFromWishlist(id).unwrap();
//             } else {
//                 await addToWishlist(id).unwrap();
//             }
//         } catch (err) {
//             console.error("Wishlist action failed", err);
//         }
//     };

//     if (isLoading) return <DetailSkeleton />;

//     if (error || !product) return (
//         <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-6">
//             <p className="text-[16px] font-semibold text-gray-500 m-0">Product not found</p>
//             <Link to="/"
//                 className="px-5 py-2.5 bg-gray-900 text-white text-[12px] font-bold
//           uppercase tracking-widest rounded no-underline hover:bg-[#ee7361] transition-colors">
//                 Back to Home
//             </Link>
//         </div>
//     );

//     // ── Derived data ──────────────────────────────────────────────────
//     const sortedImages = [...(product.images || [])].sort((a, b) =>
//         a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
//     );

//     const allColours = product.availableColours?.flatMap(c =>
//         c.split(",").map(s => s.trim())
//     ) || [];
//     const displayColour = selectedColour || allColours[0] || ""; const displayMrp = product.mrp;
//     const displayPrice = product.minPrice ?? product.mrp;
//     const discount = displayMrp && displayPrice
//         ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
//         : 0;
//     const isInStock = (product.totalStock > 0) || (product.stock > 0);

//     const sizesForColour = product.variants
//         ?.filter(v =>
//             v.status === "active" &&
//             v.colour.split(",").map(s => s.trim().toLowerCase())
//                 .includes(displayColour.toLowerCase())
//         )
//         .flatMap(v => v.size.split(",").map(s => s.trim())) || [];
//     const activeVariant = product.variants?.find(v =>
//         v.size.split(",").map(s => s.trim()).includes(selectedSize) &&
//         v.colour.split(",").map(s => s.trim().toLowerCase())
//             .includes(displayColour.toLowerCase())
//     );

//     const isOutOfStock = activeVariant
//         ? activeVariant.stockQty === 0
//         : !isInStock;

//     const categoryName = typeof product.category === "object"
//         ? product.category.name : product.category || "";
//     const categorySlug = typeof product.category === "object"
//         ? product.category.slug : (product.category || "").toLowerCase();

//     // ── Add to Cart (from drawer confirm) ────────────────────────────
//     const handleDrawerConfirm = async (chosenSize, chosenVariant) => {
//         if (!isLoggedIn) { navigate("/login"); return; }
//         if (!chosenVariant) return;

//         try {
//             await addToCart({
//                 productId: product._id,
//                 variantId: chosenVariant._id,
//                 quantity: qty,
//             }).unwrap();

//             // Sync main page state
//             setSelectedSize(chosenSize);
//             setDrawerOpen(false);

//             setAddedProduct(product);
//             setAddedVariant(chosenVariant);
//             setModalOpen(true);
//         } catch (err) {
//             console.error("Add to cart failed", err);
//         }
//     };

//     // ── Add to Cart button click ──────────────────────────────────────
//     const handleAddToCart = () => {
//         if (!isLoggedIn) { navigate("/login"); return; }
//         // If size already selected on main page, skip drawer
//         if (selectedSize && activeVariant) {
//             handleDrawerConfirm(selectedSize, activeVariant);
//         } else {
//             setDrawerOpen(true);
//         }
//     };

//     // ── Buy Now ───────────────────────────────────────────────────────
//     const handleBuyNow = async () => {
//         if (!isLoggedIn) { navigate("/login"); return; }
//         if (!selectedSize) { setSizeError(true); return; }
//         if (!activeVariant) return;
//         setSizeError(false);
//         try {
//             await addToCart({
//                 productId: product._id,
//                 variantId: activeVariant._id,
//                 quantity: qty,
//             }).unwrap();
//             navigate("/cart");
//         } catch (err) {
//             console.error("Buy now failed", err);
//         }
//     };

//     const cartSubtotal = cartData?.data?.items?.reduce(
//         (sum, item) => sum + item.price * item.quantity, 0
//     ) || 0;

//     return (
//         <div className="min-h-screen bg-white">
//             <div className="max-w-[1100px] mx-auto px-4 sm:px-8">

//                 {/* ── Breadcrumb ── */}
//                 <nav className="flex items-center gap-1 text-[11px] text-gray-400 py-3 flex-wrap">
//                     <Link to="/" className="hover:text-gray-700 no-underline transition-colors">
//                         Home
//                     </Link>
//                     <span className="text-gray-300 mx-0.5">›</span>
//                     {categoryName && (
//                         <>
//                             <Link to={`/${categorySlug}`}
//                                 className="hover:text-gray-700 no-underline transition-colors capitalize">
//                                 {categoryName}
//                             </Link>
//                             <span className="text-gray-300 mx-0.5">›</span>
//                         </>
//                     )}
//                     <span className="text-gray-700 font-medium truncate max-w-[200px] sm:max-w-none">
//                         {product.name}
//                     </span>
//                 </nav>

//                 {/* ── Main layout ── */}
//                 <div className="flex flex-col lg:flex-row gap-8 xl:gap-14 pb-16">

//                     {/* ═══ LEFT — Images ═══ */}
//                     <div className="w-full lg:w-[52%]">
//                         <div className="relative overflow-hidden bg-[#f6f6f4] rounded"
//                             style={{ aspectRatio: "3/4" }}>
//                             <img
//                                 src={sortedImages[activeImg]?.url || ""}
//                                 alt={product.name}
//                                 className="w-full h-full object-cover object-top transition-opacity duration-300"
//                             />

//                             {/* Wishlist heart */}
//                             <button
//                                 onClick={handleWishlist}
//                                 disabled={isWishlisting || isUnwishlisting}
//                                 className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90
//                   flex items-center justify-center shadow-md border border-gray-100
//                   cursor-pointer hover:scale-110 transition-all duration-200 z-10
//                   disabled:opacity-60"
//                             >
//                                 <svg width="17" height="17" viewBox="0 0 24 24"
//                                     fill={isWishlisted ? "#ee7361" : "none"}
//                                     stroke={isWishlisted ? "#ee7361" : "#555"}
//                                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//                                 </svg>
//                             </button>

//                             {/* Prev / Next arrows */}
//                             {sortedImages.length > 1 && (
//                                 <>
//                                     <button
//                                         onClick={() => setActiveImg(i => (i - 1 + sortedImages.length) % sortedImages.length)}
//                                         className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
//                       bg-white shadow border border-gray-200 flex items-center justify-center
//                       cursor-pointer hover:shadow-md transition-all z-10"
//                                     >
//                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
//                                             stroke="#555" strokeWidth="2.5">
//                                             <path d="M15 18l-6-6 6-6" />
//                                         </svg>
//                                     </button>
//                                     <button
//                                         onClick={() => setActiveImg(i => (i + 1) % sortedImages.length)}
//                                         className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
//                       bg-white shadow border border-gray-200 flex items-center justify-center
//                       cursor-pointer hover:shadow-md transition-all z-10"
//                                     >
//                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
//                                             stroke="#555" strokeWidth="2.5">
//                                             <path d="M9 18l6-6-6-6" />
//                                         </svg>
//                                     </button>
//                                 </>
//                             )}
//                         </div>

//                         {/* Thumbnail strip */}
//                         {sortedImages.length > 1 && (
//                             <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
//                                 {sortedImages.map((img, i) => (
//                                     <button
//                                         key={i}
//                                         onClick={() => setActiveImg(i)}
//                                         className={`shrink-0 overflow-hidden rounded border-[1.5px] cursor-pointer
//                       p-0 bg-transparent transition-all
//                       ${activeImg === i
//                                                 ? "border-gray-900"
//                                                 : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
//                                             }`}
//                                         style={{ width: 70, height: 85 }}
//                                     >
//                                         <img src={img.url} alt={`View ${i + 1}`}
//                                             className="w-full h-full object-cover object-top" />
//                                     </button>
//                                 ))}
//                             </div>
//                         )}
//                     </div>

//                     {/* ═══ RIGHT — Info ═══ */}
//                     <div className="w-full lg:w-[48%] flex flex-col gap-5 lg:pt-2">

//                         {/* Tags */}
//                         <div className="flex gap-1.5 flex-wrap -mb-2">
//                             {product.isFeatured && (
//                                 <span className="text-[9px] font-bold uppercase tracking-widest
//                   bg-[#ee7361] text-white px-2 py-[3px] rounded-sm">
//                                     Featured
//                                 </span>
//                             )}
//                             {product.tags?.map(tag => (
//                                 <span key={tag} className="text-[9px] font-bold uppercase tracking-widest
//                     bg-gray-900 text-white px-2 py-[3px] rounded-sm">
//                                     {tag}
//                                 </span>
//                             ))}
//                         </div>

//                         {/* Product name */}
//                         <h1 className="m-0 text-gray-900 font-semibold leading-snug"
//                             style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}>
//                             {product.name}
//                         </h1>

//                         {/* Price + stock */}
//                         <div className="flex flex-col gap-1">
//                             <div className="flex items-baseline gap-3 flex-wrap">
//                                 <span className="text-[18px] font-semibold text-gray-900">
//                                     MRP ₹{displayMrp?.toLocaleString("en-IN")}.00
//                                 </span>
//                                 {discount > 0 && (
//                                     <>
//                                         <span className="text-[14px] text-gray-400 line-through">
//                                             ₹{displayPrice?.toLocaleString("en-IN")}
//                                         </span>
//                                         <span className="text-[13px] font-bold text-green-600">
//                                             {discount}% OFF
//                                         </span>
//                                     </>
//                                 )}
//                             </div>
//                             <div className="flex items-center gap-4">
//                                 <span className="text-[11px] text-gray-400">
//                                     (Inclusive of All Taxes)
//                                 </span>
//                                 <div className="flex items-center gap-1.5">
//                                     <span className="w-2 h-2 rounded-full"
//                                         style={{ backgroundColor: isInStock ? "#22c55e" : "#ef4444" }} />
//                                     <span className={`text-[12px] font-medium
//                     ${isInStock ? "text-green-600" : "text-red-500"}`}>
//                                         {isInStock ? "In stock" : "Out of stock"}
//                                     </span>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Colours */}
//                         {product.availableColours?.length > 0 && (
//                             <div>
//                                 <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">
//                                     Colors
//                                 </p>
//                                 <div className="flex gap-2 flex-wrap">
//                                     {product.availableColours.flatMap(c => c.split(",").map(s => s.trim())).map((colour, idx) => {
//                                         const imgUrl = sortedImages[idx]?.url || sortedImages[0]?.url || "";
//                                         const isActive = displayColour === colour;
//                                         return (
//                                             <button
//                                                 key={colour}
//                                                 onClick={() => {
//                                                     setSelectedColour(colour);
//                                                     setSelectedSize("");
//                                                     setActiveImg(idx < sortedImages.length ? idx : 0);
//                                                 }}
//                                                 title={colour}
//                                                 className={`overflow-hidden rounded cursor-pointer p-0 bg-transparent
//                           border-2 transition-all shrink-0
//                           ${isActive
//                                                         ? "border-gray-900"
//                                                         : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
//                                                     }`}
//                                                 style={{ width: 56, height: 68 }}
//                                             >
//                                                 <img src={imgUrl} alt={colour}
//                                                     className="w-full h-full object-cover object-top" />
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </div>
//                         )}

//                         {/* Sizes */}
//                         <div>
//                             <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">Size</p>
//                             <div className="flex flex-wrap gap-2">
//                                 {sizesForColour.map(size => {
//                                     const variant = product.variants?.find(
//                                         v => v.size === size && v.colour === displayColour
//                                     );
//                                     const outOfStock = variant ? variant.stockQty === 0 : false;
//                                     const isActive = selectedSize === size;
//                                     return (
//                                         <button
//                                             key={size}
//                                             disabled={outOfStock}
//                                             onClick={() => { setSelectedSize(size); setSizeError(false); }}
//                                             className={`w-10 h-10 rounded-full text-[12px] font-semibold
//                         border cursor-pointer transition-all flex items-center justify-center
//                         ${outOfStock
//                                                     ? "border-gray-100 text-gray-300 cursor-not-allowed line-through bg-white"
//                                                     : isActive
//                                                         ? "border-gray-900 bg-gray-900 text-white"
//                                                         : "border-gray-300 text-gray-700 bg-white hover:border-gray-600"
//                                                 }`}
//                                         >
//                                             {size}
//                                         </button>
//                                     );
//                                 })}
//                             </div>
//                             {sizeError && (
//                                 <p className="text-[11px] text-red-500 mt-2 m-0 font-medium">
//                                     Please select a size
//                                 </p>
//                             )}
//                         </div>

//                         {/* Short description */}
//                         {product.shortDescription && (
//                             <p className="text-[13px] text-gray-600 leading-relaxed m-0">
//                                 {product.shortDescription}
//                             </p>
//                         )}

//                         {/* ── Action row ── */}
//                         <div className="flex flex-col gap-3">

//                             {/* Qty stepper + Buy Now */}
//                             <div className="flex items-center gap-2 flex-wrap">
//                                 <div className="flex items-center border border-gray-300 rounded overflow-hidden shrink-0">
//                                     <button onClick={() => setQty(q => Math.max(1, q - 1))}
//                                         className="w-9 h-10 flex items-center justify-center text-gray-600
//                       bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]">
//                                         −
//                                     </button>
//                                     <span className="w-8 text-center text-[13px] font-semibold text-gray-900
//                     border-l border-r border-gray-300 h-10 flex items-center justify-center">
//                                         {qty}
//                                     </span>
//                                     <button onClick={() => setQty(q => q + 1)}
//                                         className="w-9 h-10 flex items-center justify-center text-gray-600
//                       bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]">
//                                         +
//                                     </button>
//                                 </div>

//                                 <button
//                                     onClick={handleBuyNow}
//                                     disabled={isOutOfStock}
//                                     className={`flex-1 min-w-[100px] h-10 text-[12px] font-bold uppercase
//                     tracking-widest border-none rounded cursor-pointer transition-all
//                     ${isOutOfStock
//                                             ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                                             : "bg-gray-900 text-white hover:bg-[#ee7361]"
//                                         }`}
//                                 >
//                                     Buy Now
//                                 </button>
//                             </div>

//                             {/* ADD TO CART — opens drawer if no size selected */}
//                             <button
//                                 onClick={handleAddToCart}
//                                 disabled={isAdding || isOutOfStock}
//                                 className={`w-full h-[48px] text-[13px] font-bold uppercase tracking-widest
//                   border-none cursor-pointer transition-colors
//                   ${isOutOfStock
//                                         ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                                         : isAdding
//                                             ? "bg-gray-800 text-white opacity-70 cursor-not-allowed"
//                                             : "bg-black text-white hover:bg-[#ee7361]"
//                                     }`}
//                             >
//                                 {isOutOfStock ? "Out of Stock" : isAdding ? "Adding…" : "Add to Cart"}
//                             </button>
//                         </div>

//                         {/* Cart modal (shown after drawer confirm) */}
//                         <AddToCartModal
//                             isOpen={modalOpen}
//                             onClose={() => setModalOpen(false)}
//                             product={addedProduct}
//                             variant={addedVariant}
//                             cartSubtotal={cartSubtotal}
//                         />

//                         {/* Low stock warning (main page) */}
//                         {activeVariant && activeVariant.stockQty > 0 && activeVariant.stockQty <= 5 && (
//                             <p className="text-[12px] font-bold text-orange-500 m-0 -mt-2">
//                                 Only {activeVariant.stockQty} left in stock!
//                             </p>
//                         )}

//                         {/* Size Guide | Delivery & Return */}
//                         <div className="flex items-center gap-0 border-t border-gray-100 pt-4">
//                             <button className="text-[12px] font-semibold text-gray-700 bg-transparent
//                 border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
//                                 Size Guide
//                             </button>
//                             <span className="text-gray-300 mx-3">|</span>
//                             <button className="text-[12px] font-semibold text-gray-700 bg-transparent
//                 border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
//                                 Delivery &amp; Return
//                             </button>
//                         </div>

//                         {/* Product meta */}
//                         <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
//                             <div>
//                                 <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
//                                     Country of Origin
//                                 </span>
//                                 <p className="text-[12px] text-gray-700 m-0 mt-0.5">India</p>
//                             </div>
//                             <div>
//                                 <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
//                                     Marketed and distributed by
//                                 </span>
//                                 <p className="text-[12px] text-gray-700 m-0 mt-0.5 leading-relaxed">
//                                     {product.brand}<br />
//                                     {typeof product.category === "object"
//                                         ? product.category.name : product.category}
//                                 </p>
//                             </div>

//                             {product.clothDetails?.material && (
//                                 <div className="flex flex-wrap gap-x-6 gap-y-2">
//                                     {[
//                                         ["Material", product.clothDetails.material],
//                                         ["Fit", product.clothDetails.fit],
//                                         ["Sleeve", product.clothDetails.sleeve],
//                                         ["Wash Care", product.clothDetails.washCare],
//                                     ].filter(([, v]) => v).map(([label, value]) => (
//                                         <div key={label}>
//                                             <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
//                                                 {label}
//                                             </span>
//                                             <p className="text-[12px] font-medium text-gray-700 m-0 mt-0.5">
//                                                 {value}
//                                             </p>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}

//                             {product.description && (
//                                 <div className="border-t border-gray-100 pt-3">
//                                     <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
//                                         Description
//                                     </span>
//                                     <p className="text-[12px] text-gray-600 leading-relaxed m-0 mt-1.5 line-clamp-4">
//                                         {product.description}
//                                     </p>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* ── Variant Selection Drawer ── */}
//             <VariantDrawer
//                 isOpen={drawerOpen}
//                 onClose={() => setDrawerOpen(false)}
//                 product={product}
//                 displayColour={displayColour}
//                 sizesForColour={sizesForColour}
//                 onConfirm={handleDrawerConfirm}
//                 isAdding={isAdding}
//             />
//         </div>
//     );
// };

// export default ProductDetail;

// pages/ProductDetail.jsx
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useGetProductDetailQuery } from "./productApiSlice";
import { useAddToCartMutation, useGetCartQuery } from "../addtoCart/addtocartapislice";
import {
    useCheckWishlistQuery,
    useAddToWishlistMutation,
    useRemoveFromWishlistMutation,
} from "../wishlists/wishlistApiSlice";
import AddToCartModal from "../addtoCart/AddToCartModal";
import { getAuthFromCookie } from "../../utils/authCookies";

// ── Helpers for comma-separated size/colour values ────────────────────────────
const splitVal = (str = "") => str.split(",").map(s => s.trim()).filter(Boolean);
const includesVal = (str = "", val = "") =>
    splitVal(str).some(s => s.toLowerCase() === val.toLowerCase());

// Find variant matching a specific size + colour (handles comma-separated)
const findVariant = (variants = [], size, colour) =>
    variants.find(v => includesVal(v.size, size) && includesVal(v.colour, colour));

// ── Skeleton ──────────────────────────────────────────────────────────────────
const DetailSkeleton = () => (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-6 animate-pulse">
        <div className="h-3 bg-gray-200 rounded w-64 mb-6" />
        <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-[55%]">
                <div className="bg-gray-200 rounded" style={{ aspectRatio: "3/4" }} />
                <div className="flex gap-3 mt-3">
                    {[1, 2, 3, 4].map(i => <div key={i} className="w-[70px] h-[85px] bg-gray-200 rounded" />)}
                </div>
            </div>
            <div className="flex-1 flex flex-col gap-4 pt-2">
                <div className="h-6 bg-gray-200 rounded w-3/4" />
                <div className="h-5 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="h-4 bg-gray-200 rounded w-full mt-4" />
                <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-8 w-10 bg-gray-200 rounded-full" />)}
                </div>
                <div className="flex gap-3 mt-4">
                    <div className="h-11 flex-1 bg-gray-200 rounded" />
                    <div className="h-11 flex-1 bg-gray-200 rounded" />
                </div>
            </div>
        </div>
    </div>
);

// ── Variant Drawer (slides from right) ───────────────────────────────────────
const VariantDrawer = ({ isOpen, onClose, product, displayColour, sizesForColour, onConfirm, isAdding }) => {
    const [drawerSize, setDrawerSize] = useState("");
    const [drawerError, setDrawerError] = useState(false);

    const sortedImages = [...(product?.images || [])].sort((a, b) =>
        a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
    );
    const primaryImage = sortedImages[0]?.url || "";
    const displayMrp = product?.mrp;
    const displayPrice = product?.minPrice ?? product?.mrp;
    const discount = displayMrp && displayPrice
        ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100) : 0;

    const handleContinue = () => {
        if (!drawerSize) { setDrawerError(true); return; }
        // ✅ Use helper — handles comma-separated sizes/colours
        const variant = findVariant(product?.variants, drawerSize, displayColour);
        if (!variant) { setDrawerError(true); return; }
        onConfirm(drawerSize, variant);
    };

    const handleClose = () => { setDrawerSize(""); setDrawerError(false); onClose(); };

    return (
        <>
            <div
                onClick={handleClose}
                className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300
                    ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
            />
            <div className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-50
                shadow-2xl flex flex-col transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "translate-x-full"}`}>

                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                    <h2 className="text-[15px] font-bold text-gray-900 m-0 uppercase tracking-wider">
                        Select variant
                    </h2>
                    <button onClick={handleClose}
                        className="w-8 h-8 flex items-center justify-center rounded-full
                            bg-gray-100 hover:bg-gray-200 border-none cursor-pointer transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                            stroke="#555" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Product summary */}
                <div className="flex items-center gap-4 px-5 py-4 bg-gray-50 border-b border-gray-100">
                    <div className="w-[64px] h-[78px] rounded overflow-hidden shrink-0 bg-[#f0ede8]">
                        <img src={primaryImage} alt={product?.name}
                            className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                            {product?.brand}
                        </span>
                        <p className="text-[13px] font-semibold text-gray-900 m-0 leading-snug line-clamp-2">
                            {product?.name}
                        </p>
                        <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                            {discount > 0 ? (
                                <>
                                    <span className="text-[13px] text-gray-400 line-through">
                                        ₹{displayMrp?.toLocaleString("en-IN")}
                                    </span>
                                    <span className="text-[15px] font-bold text-gray-900">
                                        ₹{displayPrice?.toLocaleString("en-IN")}
                                    </span>
                                    <span className="text-[11px] font-bold text-green-600">{discount}% OFF</span>
                                </>
                            ) : (
                                <span className="text-[15px] font-bold text-gray-900">
                                    ₹{displayMrp?.toLocaleString("en-IN")}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Size selection */}
                <div className="flex-1 overflow-y-auto px-5 py-5">
                    <p className="text-[12px] font-bold uppercase tracking-widest text-gray-500 mb-3 m-0">
                        Select Size
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                        {sizesForColour.map(size => {
                            // ✅ Use helper for out-of-stock check
                            const variant = findVariant(product?.variants, size, displayColour);
                            const outOfStock = variant ? variant.stockQty === 0 : false;
                            const isActive = drawerSize === size;
                            return (
                                <button
                                    key={size}
                                    disabled={outOfStock}
                                    onClick={() => { setDrawerSize(size); setDrawerError(false); }}
                                    className={`min-w-[52px] h-11 px-3 rounded-lg text-[13px] font-semibold
                                        border-2 cursor-pointer transition-all flex items-center justify-center
                                        ${outOfStock
                                            ? "border-gray-100 text-gray-300 cursor-not-allowed line-through bg-white"
                                            : isActive
                                                ? "border-gray-900 bg-gray-900 text-white shadow-md"
                                                : "border-gray-200 text-gray-700 bg-white hover:border-gray-500"
                                        }`}
                                >
                                    {size}
                                </button>
                            );
                        })}
                    </div>
                    {drawerError && (
                        <p className="text-[11px] text-red-500 mt-3 m-0 font-medium">
                            Please select a size to continue
                        </p>
                    )}
                    {drawerSize && (() => {
                        const v = findVariant(product?.variants, drawerSize, displayColour);
                        return v && v.stockQty > 0 && v.stockQty <= 5
                            ? <p className="text-[11px] font-bold text-orange-500 mt-3 m-0">Only {v.stockQty} left!</p>
                            : null;
                    })()}
                </div>

                {/* Footer */}
                <div className="px-5 py-4 border-t border-gray-100">
                    <button
                        onClick={handleContinue}
                        disabled={isAdding}
                        className={`w-full h-12 text-[13px] font-bold uppercase tracking-widest
                            border-none rounded cursor-pointer transition-all
                            ${isAdding
                                ? "bg-gray-800 text-white opacity-70 cursor-not-allowed"
                                : drawerSize
                                    ? "bg-gray-900 text-white hover:bg-[#ee7361]"
                                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                            }`}
                    >
                        {isAdding ? "Adding…" : "Continue"}
                    </button>
                </div>
            </div>
        </>
    );
};

// ── Main Product Detail ───────────────────────────────────────────────────────
const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isLoading, error } = useGetProductDetailQuery(id);
    // ✅ Handle both single product and array response
    const product = data?.data?.product ?? data?.data?.products?.[0] ?? null;

    const [activeImg, setActiveImg] = useState(0);
    const [selectedColour, setSelectedColour] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [qty, setQty] = useState(1);
    const [sizeError, setSizeError] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [addedProduct, setAddedProduct] = useState(null);
    const [addedVariant, setAddedVariant] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();
    const { data: cartData } = useGetCartQuery();

    const auth = getAuthFromCookie();
    console.log(auth, "123auth")
    const isLoggedIn = !!auth?.refreshToken;

    const { data: wishlistCheck } = useCheckWishlistQuery(id, { skip: !isLoggedIn });
    const isWishlisted = wishlistCheck?.data?.isWishlisted || false;
    const [addToWishlist, { isLoading: isWishlisting }] = useAddToWishlistMutation();
    const [removeFromWishlist, { isLoading: isUnwishlisting }] = useRemoveFromWishlistMutation();

    const handleWishlist = async (e) => {
        e.preventDefault();
        if (!isLoggedIn) { navigate("/login"); return; }
        try {
            isWishlisted ? await removeFromWishlist(id).unwrap() : await addToWishlist(id).unwrap();
        } catch (err) { console.error("Wishlist failed", err); }
    };

    if (isLoading) return <DetailSkeleton />;
    if (error || !product) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-6">
            <p className="text-[16px] font-semibold text-gray-500 m-0">Product not found</p>
            <Link to="/" className="px-5 py-2.5 bg-gray-900 text-white text-[12px] font-bold
                uppercase tracking-widest rounded no-underline hover:bg-[#ee7361] transition-colors">
                Back to Home
            </Link>
        </div>
    );

    // ── Derived data ──────────────────────────────────────────────────────────
    const sortedImages = [...(product.images || [])].sort((a, b) =>
        a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
    );

    // ✅ Flatten comma-separated colours
    const allColours = product.availableColours?.flatMap(c => splitVal(c)) || [];
    const displayColour = selectedColour || allColours[0] || "";

    const displayMrp = product.mrp;
    const displayPrice = product.minPrice ?? product.mrp;
    const discount = displayMrp && displayPrice
        ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100) : 0;
    const isInStock = (product.totalStock > 0) || (product.stock > 0);

    // ✅ Flatten comma-separated sizes filtered by selected colour
    const sizesForColour = product.variants
        ?.filter(v => v.status === "active" && includesVal(v.colour, displayColour))
        .flatMap(v => splitVal(v.size)) || [];

    // ✅ Find active variant using helper
    const activeVariant = selectedSize
        ? findVariant(product.variants, selectedSize, displayColour)
        : null;

    const isOutOfStock = activeVariant ? activeVariant.stockQty === 0 : !isInStock;

    const categoryName = typeof product.category === "object"
        ? product.category.name : product.category || "";
    const categorySlug = typeof product.category === "object"
        ? product.category.slug : (product.category || "").toLowerCase();

    // ── Add to Cart from drawer ───────────────────────────────────────────────
    const handleDrawerConfirm = async (chosenSize, chosenVariant) => {
        if (!isLoggedIn) { navigate("/login"); return; }
        if (!chosenVariant) { console.error("Variant not found"); return; }
        try {
            await addToCart({
                productId: product._id,
                variantId: chosenVariant._id,
                quantity: qty,
            }).unwrap();
            setSelectedSize(chosenSize);
            setDrawerOpen(false);
            setAddedProduct(product);
            setAddedVariant(chosenVariant);
            setModalOpen(true);
        } catch (err) { console.error("Add to cart failed", err); }
    };

    // ── Add to Cart button ────────────────────────────────────────────────────
    const handleAddToCart = () => {
        if (!isLoggedIn) { navigate("/login"); return; }
        if (selectedSize && activeVariant) {
            // Size already selected → skip drawer
            handleDrawerConfirm(selectedSize, activeVariant);
        } else {
            // Open drawer to pick size
            setDrawerOpen(true);
        }
    };

    // ── Buy Now ───────────────────────────────────────────────────────────────
    const handleBuyNow = async () => {
        if (!isLoggedIn) { navigate("/login"); return; }

        // ✅ If no size selected → open drawer instead of silently failing
        if (!selectedSize) {
            setDrawerOpen(true);
            return;
        }

        const variant = findVariant(product.variants, selectedSize, displayColour);
        if (!variant) { setSizeError(true); return; }

        setSizeError(false);
        try {
            await addToCart({
                productId: product._id,
                variantId: variant._id,
                quantity: qty,
            }).unwrap();
            navigate("/cart");
        } catch (err) { console.error("Buy now failed", err); }
    };

    const cartSubtotal = cartData?.data?.items?.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    ) || 0;

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-8">

                {/* Breadcrumb */}
                <nav className="flex items-center gap-1 text-[11px] text-gray-400 py-3 flex-wrap">
                    <Link to="/" className="hover:text-gray-700 no-underline transition-colors">Home</Link>
                    <span className="text-gray-300 mx-0.5">›</span>
                    {categoryName && (
                        <>
                            <Link to={`/${categorySlug}`}
                                className="hover:text-gray-700 no-underline transition-colors capitalize">
                                {categoryName}
                            </Link>
                            <span className="text-gray-300 mx-0.5">›</span>
                        </>
                    )}
                    <span className="text-gray-700 font-medium truncate max-w-[200px] sm:max-w-none">
                        {product.name}
                    </span>
                </nav>

                <div className="flex flex-col lg:flex-row gap-8 xl:gap-14 pb-16">

                    {/* ═══ LEFT — Images ═══ */}
                    <div className="w-full lg:w-[52%]">
                        <div className="relative overflow-hidden bg-[#f6f6f4] rounded"
                            style={{ aspectRatio: "3/4" }}>
                            <img src={sortedImages[activeImg]?.url || ""} alt={product.name}
                                className="w-full h-full object-cover object-top transition-opacity duration-300" />

                            {/* Wishlist */}
                            <button onClick={handleWishlist} disabled={isWishlisting || isUnwishlisting}
                                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90
                                    flex items-center justify-center shadow-md border border-gray-100
                                    cursor-pointer hover:scale-110 transition-all duration-200 z-10 disabled:opacity-60">
                                <svg width="17" height="17" viewBox="0 0 24 24"
                                    fill={isWishlisted ? "#ee7361" : "none"}
                                    stroke={isWishlisted ? "#ee7361" : "#555"}
                                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>

                            {sortedImages.length > 1 && (
                                <>
                                    <button onClick={() => setActiveImg(i => (i - 1 + sortedImages.length) % sortedImages.length)}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
                                            bg-white shadow border border-gray-200 flex items-center justify-center
                                            cursor-pointer hover:shadow-md transition-all z-10">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5">
                                            <path d="M15 18l-6-6 6-6" />
                                        </svg>
                                    </button>
                                    <button onClick={() => setActiveImg(i => (i + 1) % sortedImages.length)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
                                            bg-white shadow border border-gray-200 flex items-center justify-center
                                            cursor-pointer hover:shadow-md transition-all z-10">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5">
                                            <path d="M9 18l6-6-6-6" />
                                        </svg>
                                    </button>
                                </>
                            )}
                        </div>

                        {sortedImages.length > 1 && (
                            <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
                                {sortedImages.map((img, i) => (
                                    <button key={i} onClick={() => setActiveImg(i)}
                                        className={`shrink-0 overflow-hidden rounded border-[1.5px] cursor-pointer
                                            p-0 bg-transparent transition-all
                                            ${activeImg === i ? "border-gray-900" : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"}`}
                                        style={{ width: 70, height: 85 }}>
                                        <img src={img.url} alt={`View ${i + 1}`}
                                            className="w-full h-full object-cover object-top" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* ═══ RIGHT — Info ═══ */}
                    <div className="w-full lg:w-[48%] flex flex-col gap-5 lg:pt-2">

                        {/* Tags */}
                        <div className="flex gap-1.5 flex-wrap -mb-2">
                            {product.isFeatured && (
                                <span className="text-[9px] font-bold uppercase tracking-widest
                                    bg-[#ee7361] text-white px-2 py-[3px] rounded-sm">Featured</span>
                            )}
                            {product.tags?.map(tag => (
                                <span key={tag} className="text-[9px] font-bold uppercase tracking-widest
                                    bg-gray-900 text-white px-2 py-[3px] rounded-sm">{tag}</span>
                            ))}
                        </div>

                        <h1 className="m-0 text-gray-900 font-semibold leading-snug"
                            style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}>
                            {product.name}
                        </h1>

                        {/* Price */}
                        <div className="flex flex-col gap-1">
                            <div className="flex items-baseline gap-3 flex-wrap">
                                <span className="text-[18px] font-semibold text-gray-900">
                                    MRP ₹{displayMrp?.toLocaleString("en-IN")}.00
                                </span>
                                {discount > 0 && (
                                    <>
                                        <span className="text-[14px] text-gray-400 line-through">
                                            ₹{displayPrice?.toLocaleString("en-IN")}
                                        </span>
                                        <span className="text-[13px] font-bold text-green-600">{discount}% OFF</span>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-[11px] text-gray-400">(Inclusive of All Taxes)</span>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full"
                                        style={{ backgroundColor: isInStock ? "#22c55e" : "#ef4444" }} />
                                    <span className={`text-[12px] font-medium ${isInStock ? "text-green-600" : "text-red-500"}`}>
                                        {isInStock ? "In stock" : "Out of stock"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* ✅ Colours — flattened comma-separated */}
                        {allColours.length > 0 && (
                            <div>
                                <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">Colors</p>
                                <div className="flex gap-2 flex-wrap">
                                    {allColours.map((colour, idx) => {
                                        const imgUrl = sortedImages[idx]?.url || sortedImages[0]?.url || "";
                                        const isActive = displayColour === colour;
                                        return (
                                            <button key={colour}
                                                onClick={() => {
                                                    setSelectedColour(colour);
                                                    setSelectedSize("");
                                                    setActiveImg(idx < sortedImages.length ? idx : 0);
                                                }}
                                                title={colour}
                                                className={`overflow-hidden rounded cursor-pointer p-0 bg-transparent
                                                    border-2 transition-all shrink-0
                                                    ${isActive ? "border-gray-900" : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"}`}
                                                style={{ width: 56, height: 68 }}>
                                                <img src={imgUrl} alt={colour}
                                                    className="w-full h-full object-cover object-top" />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* ✅ Sizes — flattened comma-separated */}
                        <div>
                            <p className="text-[13px] font-semibold text-gray-800 mb-2.5 m-0">Size</p>
                            <div className="flex flex-wrap gap-2">
                                {sizesForColour.map(size => {
                                    const variant = findVariant(product.variants, size, displayColour);
                                    const outOfStock = variant ? variant.stockQty === 0 : false;
                                    const isActive = selectedSize === size;
                                    return (
                                        <button key={size} disabled={outOfStock}
                                            onClick={() => { setSelectedSize(size); setSizeError(false); }}
                                            className={`w-10 h-10 rounded-full text-[12px] font-semibold
                                                border cursor-pointer transition-all flex items-center justify-center
                                                ${outOfStock
                                                    ? "border-gray-100 text-gray-300 cursor-not-allowed line-through bg-white"
                                                    : isActive
                                                        ? "border-gray-900 bg-gray-900 text-white"
                                                        : "border-gray-300 text-gray-700 bg-white hover:border-gray-600"
                                                }`}>
                                            {size}
                                        </button>
                                    );
                                })}
                            </div>
                            {sizeError && (
                                <p className="text-[11px] text-red-500 mt-2 m-0 font-medium">
                                    Please select a size
                                </p>
                            )}
                        </div>

                        {product.shortDescription && (
                            <p className="text-[13px] text-gray-600 leading-relaxed m-0">
                                {product.shortDescription}
                            </p>
                        )}

                        {/* Action row */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2 flex-wrap">
                                {/* Qty stepper */}
                                <div className="flex items-center border border-gray-300 rounded overflow-hidden shrink-0">
                                    <button onClick={() => setQty(q => Math.max(1, q - 1))}
                                        className="w-9 h-10 flex items-center justify-center text-gray-600
                                            bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]">−</button>
                                    <span className="w-8 text-center text-[13px] font-semibold text-gray-900
                                        border-l border-r border-gray-300 h-10 flex items-center justify-center">
                                        {qty}
                                    </span>
                                    <button onClick={() => setQty(q => q + 1)}
                                        className="w-9 h-10 flex items-center justify-center text-gray-600
                                            bg-white hover:bg-gray-50 border-none cursor-pointer text-[16px]">+</button>
                                </div>

                                {/* Buy Now */}
                                <button onClick={handleBuyNow} disabled={isOutOfStock && !!selectedSize}
                                    className={`flex-1 min-w-[100px] h-10 text-[12px] font-bold uppercase
                                        tracking-widest border-none rounded cursor-pointer transition-all
                                        ${isOutOfStock && !!selectedSize
                                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                            : "bg-gray-900 text-white hover:bg-[#ee7361]"
                                        }`}>
                                    Buy Now
                                </button>
                            </div>

                            {/* Add to Cart */}
                            <button onClick={handleAddToCart} disabled={isAdding}
                                className={`w-full h-[48px] text-[13px] font-bold uppercase tracking-widest
                                    border-none cursor-pointer transition-colors
                                    ${isAdding
                                        ? "bg-gray-800 text-white opacity-70 cursor-not-allowed"
                                        : "bg-black text-white hover:bg-[#ee7361]"
                                    }`}>
                                {isAdding ? "Adding…" : "Add to Cart"}
                            </button>
                        </div>

                        <AddToCartModal
                            isOpen={modalOpen}
                            onClose={() => setModalOpen(false)}
                            product={addedProduct}
                            variant={addedVariant}
                            cartSubtotal={cartSubtotal}
                        />

                        {activeVariant && activeVariant.stockQty > 0 && activeVariant.stockQty <= 5 && (
                            <p className="text-[12px] font-bold text-orange-500 m-0 -mt-2">
                                Only {activeVariant.stockQty} left in stock!
                            </p>
                        )}

                        {/* Size Guide | Delivery */}
                        <div className="flex items-center gap-0 border-t border-gray-100 pt-4">
                            <button className="text-[12px] font-semibold text-gray-700 bg-transparent
                                border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
                                Size Guide
                            </button>
                            <span className="text-gray-300 mx-3">|</span>
                            <button className="text-[12px] font-semibold text-gray-700 bg-transparent
                                border-none cursor-pointer p-0 hover:text-[#ee7361] transition-colors">
                                Delivery &amp; Return
                            </button>
                        </div>

                        {/* Product meta */}
                        <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                                    Country of Origin
                                </span>
                                <p className="text-[12px] text-gray-700 m-0 mt-0.5">India</p>
                            </div>
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                                    Marketed and distributed by
                                </span>
                                <p className="text-[12px] text-gray-700 m-0 mt-0.5 leading-relaxed">
                                    {product.brand}<br />
                                    {typeof product.category === "object" ? product.category.name : product.category}
                                </p>
                            </div>
                            {product.clothDetails?.material && (
                                <div className="flex flex-wrap gap-x-6 gap-y-2">
                                    {[
                                        ["Material", product.clothDetails.material],
                                        ["Fit", product.clothDetails.fit],
                                        ["Sleeve", product.clothDetails.sleeve],
                                        ["Wash Care", product.clothDetails.washCare],
                                    ].filter(([, v]) => v).map(([label, value]) => (
                                        <div key={label}>
                                            <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                                {label}
                                            </span>
                                            <p className="text-[12px] font-medium text-gray-700 m-0 mt-0.5">{value}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {product.description && (
                                <div className="border-t border-gray-100 pt-3">
                                    <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                                        Description
                                    </span>
                                    <p className="text-[12px] text-gray-600 leading-relaxed m-0 mt-1.5 line-clamp-4">
                                        {product.description}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Variant Drawer */}
            <VariantDrawer
                isOpen={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                product={product}
                displayColour={displayColour}
                sizesForColour={sizesForColour}
                onConfirm={handleDrawerConfirm}
                isAdding={isAdding}
            />
        </div>
    );
};

export default ProductDetail;