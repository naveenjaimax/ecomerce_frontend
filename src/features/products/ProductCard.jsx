// // ProductCard.jsx
// import { useState } from "react";
// import { Link } from "react-router-dom";

// const ProductCard = ({
//   _id,
//   name,
//   slug,
//   shortDescription,
//   brand,
//   category,
//   images = [],
//   variants = [],
//   minPrice,
//   maxPrice,
//   mrp,
//   availableColours = [],
//   availableSizes = [],
//   stock,
//   tags = [],
//   isFeatured,
//   badges = [],
// }) => {
//   // Primary image first, fallback to first image
//   const sortedImages = [...images].sort((a, b) =>
//     a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
//   );
//   const primaryImage = sortedImages[0]?.url || "";
//   const hoverImage = sortedImages[1]?.url || "";

//   const [hovered, setHovered] = useState(false);
//   const [selectedColour, setSelectedColour] = useState(availableColours[0] || "");
//   const [selectedSize, setSelectedSize] = useState("");

//   const discount = mrp && minPrice ? Math.round(((mrp - minPrice) / mrp) * 100) : 0;

//   // Check stock availability for a given size/colour combo
//   const isOutOfStock = stock === 0;

//   return (
//     <Link
//       to={`/product/${slug}`}
//       className="group relative flex flex-col bg-white rounded-xl overflow-hidden
//         border border-gray-100 hover:border-[#ee7361]/30 hover:shadow-xl
//         transition-all duration-300 no-underline"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       {/* ── Image area ── */}
//       <div className="relative overflow-hidden bg-gray-50 aspect-[3/4]">
//         {/* Primary / Hover image */}
//         <img
//           src={hovered && hoverImage ? hoverImage : primaryImage}
//           alt={name}
//           className="w-full h-full object-cover object-top transition-transform duration-500
//             group-hover:scale-105"
//         />

//         {/* Badges row */}
//         <div className="absolute top-2 left-2 flex flex-col gap-1">
//           {isFeatured && (
//             <span className="bg-[#ee7361] text-white text-[9px] font-bold uppercase
//               tracking-widest px-2 py-[3px] rounded-sm">
//               Featured
//             </span>
//           )}
//           {tags.map((tag) => (
//             <span
//               key={tag}
//               className="bg-black text-white text-[9px] font-bold uppercase
//                 tracking-widest px-2 py-[3px] rounded-sm"
//             >
//               {tag}
//             </span>
//           ))}
//           {discount > 0 && (
//             <span className="bg-green-500 text-white text-[9px] font-bold
//               uppercase tracking-widest px-2 py-[3px] rounded-sm">
//               {discount}% OFF
//             </span>
//           )}
//         </div>

//         {/* Out of stock overlay */}
//         {isOutOfStock && (
//           <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
//             <span className="bg-black text-white text-[11px] font-bold uppercase
//               tracking-widest px-3 py-1 rounded">
//               Out of Stock
//             </span>
//           </div>
//         )}

//         {/* Quick colour swatches — visible on hover */}
//         {availableColours.length > 0 && (
//           <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5
//             opacity-0 group-hover:opacity-100 transition-opacity duration-200">
//             {availableColours.map((colour) => (
//               <button
//                 key={colour}
//                 title={colour}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setSelectedColour(colour);
//                 }}
//                 className="w-5 h-5 rounded-full border-2 transition-all duration-150"
//                 style={{
//                   backgroundColor: colour.toLowerCase(),
//                   borderColor: selectedColour === colour ? "#ee7361" : "#fff",
//                   boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
//                 }}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* ── Info area ── */}
//       <div className="flex flex-col gap-1.5 p-3">
//         {/* Brand & Category */}
//         <div className="flex items-center justify-between">
//           <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
//             {brand}
//           </span>
//           <span className="text-[10px] text-gray-400 uppercase tracking-wide">
//             {category}
//           </span>
//         </div>

//         {/* Product name */}
//         <h3 className="text-[14px] font-semibold text-gray-900 leading-snug line-clamp-1 m-0">
//           {name}
//         </h3>

//         {/* Short description */}
//         {shortDescription && (
//           <p className="text-[11px] text-gray-500 leading-snug line-clamp-2 m-0">
//             {shortDescription}
//           </p>
//         )}

//         {/* Size pills */}
//         {availableSizes.length > 0 && (
//           <div className="flex flex-wrap gap-1 mt-0.5">
//             {availableSizes.map((size) => (
//               <button
//                 key={size}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setSelectedSize(size);
//                 }}
//                 className={`text-[10px] font-semibold px-2 py-[2px] rounded border transition-all duration-150
//                   ${selectedSize === size
//                     ? "bg-[#ee7361] text-white border-[#ee7361]"
//                     : "bg-white text-gray-600 border-gray-200 hover:border-[#ee7361] hover:text-[#ee7361]"
//                   }`}
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Pricing row */}
//         <div className="flex items-center gap-2 mt-1">
//           <span className="text-[16px] font-bold text-gray-900">
//             ₹{minPrice === maxPrice ? minPrice : `${minPrice}–${maxPrice}`}
//           </span>
//           {mrp > minPrice && (
//             <span className="text-[12px] text-gray-400 line-through">₹{mrp}</span>
//           )}
//           {discount > 0 && (
//             <span className="text-[11px] font-bold text-green-600 ml-auto">
//               {discount}% off
//             </span>
//           )}
//         </div>

//         {/* Add to cart button */}
//         <button
//           disabled={isOutOfStock}
//           onClick={(e) => {
//             e.preventDefault();
//             // your add-to-cart handler here
//           }}
//           className={`mt-1 w-full py-2 rounded-lg text-[12px] font-bold uppercase tracking-widest
//             transition-all duration-200 border
//             ${isOutOfStock
//               ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//               : "bg-white text-[#ee7361] border-[#ee7361] hover:bg-[#ee7361] hover:text-white"
//             }`}
//         >
//           {isOutOfStock ? "Sold Out" : "Add to Cart"}
//         </button>
//       </div>
//     </Link>
//   );
// };

// export default ProductCard;

// ProductCard.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuthFromCookie } from "../../utils/authCookies";
import { useAddToCartMutation } from "../../features/cart/cartApiSlice";

const ProductCard = ({
    _id,
    name,
    slug,
    shortDescription,
    brand,
    category,
    images = [],
    variants = [],
    minPrice,
    maxPrice,
    mrp,
    availableColours = [],
    availableSizes = [],
    stock,
    tags = [],
    isFeatured,
    badges = [],
}) => {
    const navigate = useNavigate();
    const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();

    const sortedImages = [...images].sort((a, b) =>
        a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
    );
    const primaryImage = sortedImages[0]?.url || "";
    const hoverImage = sortedImages[1]?.url || "";

    const [hovered, setHovered] = useState(false);
    const [selectedColour, setSelectedColour] = useState(availableColours[0] || "");
    const [selectedSize, setSelectedSize] = useState("");

    const discount = mrp && minPrice ? Math.round(((mrp - minPrice) / mrp) * 100) : 0;
    const isOutOfStock = stock === 0;

    const handleAddToCart = async (e) => {
        // e.preventDefault();
        // e.stopPropagation();

        // ── Step 1: Check token FIRST — if no token, go to login immediately ──
        const auth = getAuthFromCookie();
        console.log(auth, "auth")

        if (!auth || !auth.accessToken) {
            navigate("/login");
            return; // ← stop here, never call API
        }

        // ── Step 2: Token exists — now find variant ──
        const variant =
            variants?.find(
                (v) =>
                    v.colour === selectedColour &&
                    (selectedSize ? v.size === selectedSize : true) &&
                    v.status === "active"
            ) || variants?.[0];

        if (!variant) {
            navigate(`/product/${_id}`);
            return;
        }

        // ── Step 3: Only now call the API ──
        try {
            await addToCart({
                productId: _id,
                variantId: variant._id,
                quantity: 1,
            }).unwrap();

            console.log("Added to cart ✓");
        } catch (err) {
            console.error("Add to cart failed", err);
        }
    };;

    return (
        <Link
            to={`/product/${_id}`}
            className="group relative flex flex-col bg-white rounded-xl overflow-hidden
        border border-gray-100 hover:border-[#ee7361]/30 hover:shadow-xl
        transition-all duration-300 no-underline"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* ── Image area ── */}
            <div className="relative overflow-hidden bg-gray-50 aspect-[3/4]">
                <img
                    src={hovered && hoverImage ? hoverImage : primaryImage}
                    alt={name}
                    className="w-full h-full object-cover object-top transition-transform duration-500
            group-hover:scale-105"
                />

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {isFeatured && (
                        <span className="bg-[#ee7361] text-white text-[9px] font-bold uppercase
              tracking-widest px-2 py-[3px] rounded-sm">
                            Featured
                        </span>
                    )}
                    {tags.map((tag) => (
                        <span key={tag}
                            className="bg-black text-white text-[9px] font-bold uppercase
                tracking-widest px-2 py-[3px] rounded-sm">
                            {tag}
                        </span>
                    ))}
                    {discount > 0 && (
                        <span className="bg-green-500 text-white text-[9px] font-bold
              uppercase tracking-widest px-2 py-[3px] rounded-sm">
                            {discount}% OFF
                        </span>
                    )}
                </div>

                {/* Out of stock overlay */}
                {isOutOfStock && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                        <span className="bg-black text-white text-[11px] font-bold uppercase
              tracking-widest px-3 py-1 rounded">
                            Out of Stock
                        </span>
                    </div>
                )}

                {/* Colour swatches on hover */}
                {availableColours.length > 0 && (
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5
            opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {availableColours.map((colour) => (
                            <button
                                key={colour}
                                title={colour}
                                onClick={(e) => { e.preventDefault(); setSelectedColour(colour); }}
                                className="w-5 h-5 rounded-full border-2 transition-all duration-150"
                                style={{
                                    backgroundColor: colour.toLowerCase(),
                                    borderColor: selectedColour === colour ? "#ee7361" : "#fff",
                                    boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* ── Info area ── */}
            <div className="flex flex-col gap-1.5 p-3">

                {/* Brand & Category */}
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
                        {brand}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">
                        {typeof category === "object" ? category?.name : category}
                    </span>
                </div>

                {/* Name */}
                <h3 className="text-[14px] font-semibold text-gray-900 leading-snug line-clamp-1 m-0">
                    {name}
                </h3>

                {/* Short description */}
                {shortDescription && (
                    <p className="text-[11px] text-gray-500 leading-snug line-clamp-2 m-0">
                        {shortDescription}
                    </p>
                )}

                {/* Size pills */}
                {availableSizes.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-0.5">
                        {availableSizes.map((size) => (
                            <button
                                key={size}
                                onClick={(e) => { e.preventDefault(); setSelectedSize(size); }}
                                className={`text-[10px] font-semibold px-2 py-[2px] rounded border transition-all
                  ${selectedSize === size
                                        ? "bg-[#ee7361] text-white border-[#ee7361]"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-[#ee7361] hover:text-[#ee7361]"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                )}

                {/* Price row */}
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-[16px] font-bold text-gray-900">
                        ₹{minPrice === maxPrice ? minPrice : `${minPrice}–${maxPrice}`}
                    </span>
                    {mrp > minPrice && (
                        <span className="text-[12px] text-gray-400 line-through">₹{mrp}</span>
                    )}
                    {discount > 0 && (
                        <span className="text-[11px] font-bold text-green-600 ml-auto">
                            {discount}% off
                        </span>
                    )}
                </div>

                {/* Add to Cart button */}
                <button
                    disabled={isOutOfStock || isAdding}
                    onClick={handleAddToCart}  // ← token check here
                    className={`mt-1 w-full py-2 rounded-lg text-[12px] font-bold uppercase tracking-widest
            transition-all duration-200 border
            ${isOutOfStock
                            ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                            : isAdding
                                ? "bg-[#ee7361] text-white border-[#ee7361] opacity-70 cursor-not-allowed"
                                : "bg-white text-[#ee7361] border-[#ee7361] hover:bg-[#ee7361] hover:text-white"
                        }`}
                >
                    {isOutOfStock ? "Sold Out" : isAdding ? "Adding..." : "Add to Cart"}
                </button>

            </div>
        </Link>
    );
};

export default ProductCard;