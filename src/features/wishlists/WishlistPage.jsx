// pages/WishlistPage.jsx
import { Link, useNavigate } from "react-router-dom";
import {
  useGetMyWishlistQuery,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
} from "./wishlistApiSlice";

// ── Skeleton ──────────────────────────────────────────────────────────
const WishlistSkeleton = () => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="flex flex-col animate-pulse">
        <div className="w-full bg-gray-200 rounded-md" style={{ aspectRatio: "3/4" }} />
        <div className="h-3 bg-gray-200 rounded mt-3 w-1/3" />
        <div className="h-4 bg-gray-200 rounded mt-2 w-3/4" />
        <div className="h-3 bg-gray-200 rounded mt-2 w-1/2" />
      </div>
    ))}
  </div>
);

// ── Wishlist Card ─────────────────────────────────────────────────────
const WishlistCard = ({ item, onRemove, isRemoving }) => {
  const product = item?.product;

  if (!product) return null;

  const primaryImage = [...(product.images || [])]
    .sort((a, b) =>
      a.isPrimary === b.isPrimary
        ? a.sortOrder - b.sortOrder
        : a.isPrimary ? -1 : 1
    )[0]?.url || "";

  const price = product.price || product.minPrice || 0;
  const mrp = product.mrp || 0;
  const discount = mrp && price && mrp > price
    ? Math.round(((mrp - price) / mrp) * 100)
    : 0;

  const isActive = product.isActive !== false;

  return (
    <div className="relative flex flex-col group">

      {/* ── Remove button ── */}
      <button
        onClick={() => onRemove(product._id)}
        disabled={isRemoving}
        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90
          flex items-center justify-center shadow border border-gray-100
          cursor-pointer hover:bg-red-50 hover:border-red-200
          transition-all duration-150 disabled:opacity-50"
        title="Remove from wishlist"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
          stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* ── Image ── */}
      <Link
        to={`/product/${product._id}`}
        className="no-underline"
      >
        <div
          className="relative w-full overflow-hidden rounded-md bg-[#f5f5f5]"
          style={{ aspectRatio: "3/4" }}
        >
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={product.name}
              className="w-full h-full object-cover object-top
                transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                stroke="#ccc" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          )}

          {/* Out of stock / inactive overlay */}
          {!isActive && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">
                Unavailable
              </span>
            </div>
          )}

          {/* Discount badge */}
          {discount > 0 && (
            <div className="absolute top-2 left-2 bg-[#ee7361] text-white
              text-[9px] font-bold uppercase px-1.5 py-[3px] rounded-sm tracking-wide">
              {discount}% OFF
            </div>
          )}
        </div>

        {/* ── Info ── */}
        <div className="flex flex-col gap-0.5 mt-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
            {product.brand || ""}
          </span>
          <span className="text-[13px] font-semibold text-[#111] leading-snug
            line-clamp-2 group-hover:text-[#ee7361] transition-colors duration-150">
            {product.name}
          </span>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {price > 0 && (
              <span className="text-[13px] font-bold text-[#111]">
                ₹{price?.toLocaleString("en-IN")}
              </span>
            )}
            {mrp > price && (
              <span className="text-[11px] text-gray-400 line-through">
                ₹{mrp?.toLocaleString("en-IN")}
              </span>
            )}
            {discount > 0 && (
              <span className="text-[10px] font-bold text-green-600">
                {discount}% off
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* ── Move to Cart button ── */}
      <Link
        to={`/product/${product._id}`}
        className="mt-2 w-full py-2 text-center text-[11px] font-bold uppercase
          tracking-widest border border-[#ee7361] text-[#ee7361] rounded
          no-underline hover:bg-[#ee7361] hover:text-white
          transition-colors duration-200"
      >
        View Product
      </Link>
    </div>
  );
};

// ── Wishlist Page ─────────────────────────────────────────────────────
const WishlistPage = () => {
  const navigate = useNavigate();

  const { data, isLoading, isFetching } = useGetMyWishlistQuery();
  const [removeFromWishlist, { isLoading: isRemoving }] = useRemoveFromWishlistMutation();
  const [clearWishlist, { isLoading: isClearing }] = useClearWishlistMutation();

  const wishlistData = data?.data || {};
  const items = wishlistData.items || [];
  const total = wishlistData.total || 0;

  const handleRemove = async (productId) => {
    try {
      await removeFromWishlist(productId).unwrap();
    } catch (err) {
      console.error("Remove from wishlist failed", err);
    }
  };

  const handleClear = async () => {
    try {
      await clearWishlist().unwrap();
    } catch (err) {
      console.error("Clear wishlist failed", err);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10">

        {/* ── Header ── */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <div>
            <h1 className="text-[24px] font-black uppercase tracking-[3px] text-[#111] m-0">
              My Wishlist
            </h1>
            <div className="w-[40px] h-[3px] bg-[#ee7361] mt-1.5" />
            {!isLoading && (
              <p className="text-[12px] text-gray-400 mt-2 m-0">
                {total} item{total !== 1 ? "s" : ""} saved
              </p>
            )}
          </div>

          {/* Clear all button */}
          {!isLoading && items.length > 0 && (
            <button
              onClick={handleClear}
              disabled={isClearing}
              className="text-[11px] font-bold uppercase tracking-widest text-gray-400
                bg-transparent border border-gray-200 px-4 py-2 cursor-pointer
                hover:border-red-300 hover:text-red-400 transition-colors
                disabled:opacity-50"
            >
              {isClearing ? "Clearing..." : "Clear All"}
            </button>
          )}
        </div>

        {/* ── Loading ── */}
        {(isLoading || isFetching) && <WishlistSkeleton />}

        {/* ── Empty state ── */}
        {!isLoading && !isFetching && items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-5">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none"
              stroke="#e5e7eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <div className="text-center">
              <p className="text-[16px] font-semibold text-gray-500 m-0">
                Your wishlist is empty
              </p>
              <p className="text-[13px] text-gray-400 mt-1">
                Save items you love and come back to them anytime
              </p>
            </div>
            <button
              onClick={() => navigate("/")}
              className="px-8 py-2.5 bg-black text-white text-[12px] font-bold
                uppercase tracking-widest border-none cursor-pointer
                hover:bg-[#ee7361] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}

        {/* ── Wishlist grid ── */}
        {!isLoading && !isFetching && items.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 gap-y-8">
            {items.map((item) => (
              <WishlistCard
                key={item._id}
                item={item}
                onRemove={handleRemove}
                isRemoving={isRemoving}
              />
            ))}
          </div>
        )}

        {/* ── Continue shopping ── */}
        {!isLoading && items.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-100 flex justify-center">
            <button
              onClick={() => navigate("/")}
              className="px-8 py-2.5 border border-gray-300 text-[11px] font-bold
                uppercase tracking-widest text-gray-600 bg-transparent cursor-pointer
                hover:border-gray-500 hover:text-gray-900 transition-colors"
            >
              ← Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default WishlistPage;