import { Link } from "react-router-dom";
import { useSearchProductsQuery } from "../sections/categroryapisice";

const NewArraivals = () => {
  const { data, isLoading, isFetching } = useSearchProductsQuery("shirts");

  const products = data?.data || [];
  const loading = isLoading || isFetching;

  return (
    <section className="bg-white py-10 px-6">

      {/* Heading */}
      <div className="max-w-[1280px] mx-auto mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] m-0">
            New Arraivals
          </h2>
          <div className="w-[40px] h-[3px] bg-[#ee7361] mt-1" />
        </div>
        <Link
          to="/search?q=shirts"
          className="text-[12px] font-bold uppercase tracking-widest text-[#ee7361]
            no-underline hover:underline"
        >
          View All →
        </Link>
      </div>

      {/* Horizontal scroll row */}
      <div className="max-w-[1280px] mx-auto overflow-x-auto pb-2">
        <div className="flex gap-4" style={{ minWidth: "max-content" }}>

          {/* Skeletons */}
          {loading &&
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex flex-col shrink-0 w-[200px] animate-pulse">
                <div className="w-full bg-gray-200 rounded-md" style={{ height: "260px" }} />
                <div className="h-2.5 bg-gray-200 rounded mt-3 w-1/3" />
                <div className="h-4 bg-gray-200 rounded mt-2 w-3/4" />
                <div className="h-3 bg-gray-200 rounded mt-2 w-1/2" />
                <div className="h-3 bg-gray-200 rounded mt-1 w-1/4" />
              </div>
            ))}

          {/* Products */}
          {!loading && products.map((product) => {

            // ── Pick primary image ──
            const primaryImage = [...(product.images || [])]
              .sort((a, b) =>
                a.isPrimary === b.isPrimary
                  ? a.sortOrder - b.sortOrder
                  : a.isPrimary ? -1 : 1
              )[0]?.url || "";

            // ── Discount % ──
            const discount =
              product.mrp && product.minPrice && product.mrp > product.minPrice
                ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
                : 0;

            // ── category is a plain string e.g. "Men" ──
            const categoryLabel = typeof product.category === "object"
              ? product.category?.name
              : product.category || "";

            const subCategoryLabel = typeof product.subCategory === "object"
              ? product.subCategory?.name
              : product.subCategory || "";

            return (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="flex flex-col shrink-0 w-[200px] no-underline group"
              >
                {/* ── Image ── */}
                <div
                  className="relative w-full overflow-hidden rounded-md bg-[#f5f5f5]"
                  style={{ height: "260px" }}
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

                  {/* Discount badge */}
                  {discount > 0 && (
                    <div className="absolute top-2 left-2 bg-[#ee7361] text-white
                      text-[9px] font-bold uppercase px-1.5 py-[3px] rounded-sm tracking-wide">
                      {discount}% OFF
                    </div>
                  )}
                </div>

                {/* ── Info ── */}
                <div className="flex flex-col gap-0.5 mt-2.5 px-0.5">

                  {/* Brand + Category */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#ee7361]">
                      {product.brand}
                    </span>
                    {categoryLabel && (
                      <span className="text-[10px] text-gray-400 uppercase tracking-wide">
                        · {categoryLabel}
                      </span>
                    )}
                    {subCategoryLabel && (
                      <span className="text-[10px] text-gray-400 uppercase tracking-wide">
                        · {subCategoryLabel}
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <span className="text-[13px] font-semibold text-[#111] leading-snug
                    line-clamp-2 group-hover:text-[#ee7361] transition-colors duration-150">
                    {product.name}
                  </span>

                  {/* Short description */}
                  {product.shortDescription && (
                    <span className="text-[11px] text-gray-400 truncate">
                      {product.shortDescription}
                    </span>
                  )}

                  {/* Price row */}
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-[13px] font-bold text-[#111]">
                      ₹{product.minPrice?.toLocaleString("en-IN")}
                    </span>
                    {product.mrp > product.minPrice && (
                      <span className="text-[11px] text-gray-400 line-through">
                        ₹{product.mrp?.toLocaleString("en-IN")}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="text-[10px] font-bold text-green-600">
                        {discount}% off
                      </span>
                    )}
                  </div>

                  {/* Available colours */}
                  {product.availableColours?.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      {product.availableColours.map((colour) => (
                        <span
                          key={colour}
                          className="text-[9px] font-bold uppercase tracking-wide
                            bg-gray-100 text-gray-500 px-1.5 py-[2px] rounded-sm"
                        >
                          {colour}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              </Link>
            );
          })}

          {/* No results */}
          {!loading && products.length === 0 && (
            <div className="flex items-center justify-center py-10 w-full">
              <p className="text-[13px] text-gray-400 font-medium">No products found</p>
            </div>
          )}

        </div>
      </div>

    </section>
  );
};

export default NewArraivals;