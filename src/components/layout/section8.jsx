import { useState } from "react";
import { Link } from "react-router-dom";
import { useSearchByTagQuery } from "../sections/categroryapisice";

/* ── Fallback data shown when API returns no results ── */
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    category: "Casual Shirts",
    name: "Men Premium Hemp Blend Light Blue Print Summer Casual Shirt",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80",
    mrp: 3199, price: 2847, discount: 11,
    colors: [{ hex: "#add8e6", label: "Light Blue" }],
    link: "/",
  },
  {
    id: 2,
    category: "Casual Shirts",
    name: "Men Premium Hemp Blend Brown Solid Summer Casual Shirt",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&q=80",
    mrp: 3699, price: 3699, discount: 0,
    colors: [{ hex: "#5c4033", label: "Brown" }],
    link: "/",
  },
  {
    id: 3,
    category: "Casual Shirts",
    name: "Men Premium Hemp Blend White Print Summer Casual Shirt",
    image: "https://images.unsplash.com/photo-1581591524425-c7e0978865fc?w=500&q=80",
    mrp: 3699, price: 3699, discount: 0,
    colors: [{ hex: "#f5f5f5", label: "White" }],
    link: "/",
  },
  {
    id: 4,
    category: "Casual Shirts",
    name: "Men Premium Hemp Blend Peach Stripe Summer Casual Shirt",
    image: "https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=500&q=80",
    mrp: 3699, price: 3292, discount: 11,
    colors: [{ hex: "#ffcba4", label: "Peach" }],
    link: "/",
  },
  {
    id: 5,
    category: "Polo T-Shirts",
    name: "Men Bamboo Blend Print Polo Neck Summer Casual T-Shirt",
    image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c73?w=500&q=80",
    mrp: 2625, price: 2336, discount: 11,
    colors: [{ hex: "#90ee90", label: "Green" }],
    link: "/",
  },
  {
    id: 6,
    category: "Casual Shirts",
    name: "Men Cotton Linen Blend Navy Blue Slim Fit Casual Shirt",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&q=80",
    mrp: 2999, price: 2549, discount: 15,
    colors: [{ hex: "#1a237e", label: "Navy" }],
    link: "/",
  },
  {
    id: 7,
    category: "Casual Shirts",
    name: "Men Premium Linen Blend Sage Green Casual Summer Shirt",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80",
    mrp: 3499, price: 2974, discount: 15,
    colors: [{ hex: "#b2c9ad", label: "Sage" }],
    link: "/",
  },
];

const VISIBLE = 4;

const TrendingNow = () => {
  const [start,    setStart]   = useState(0);
  const [wishlist, setWishlist] = useState({});

  // call searchByTag API with "trending" tag
  const { data, isLoading, isFetching } = useSearchByTagQuery({ tag: "trending", limit: 20 });

  // response shape: { success, message, data: [...] }
  const apiProducts = data?.data || [];
  const loading     = isLoading || isFetching;

  // map real API products into the same shape the UI expects
  const apiMapped = apiProducts.map((product) => {
    const primaryImage = [...(product.images || [])]
      .sort((a, b) =>
        a.isPrimary === b.isPrimary
          ? a.sortOrder - b.sortOrder
          : a.isPrimary ? -1 : 1
      )[0]?.url || "";

    const discount =
      product.mrp && product.minPrice && product.mrp > product.minPrice
        ? Math.round(((product.mrp - product.minPrice) / product.mrp) * 100)
        : 0;

    const categoryLabel =
      typeof product.category === "object"
        ? product.category?.name
        : product.category || "";

    // build colour swatches from availableColours string array
    const colors = (product.availableColours || []).map((c) => ({
      hex:   "#ccc",   // no hex in API, use neutral fallback
      label: c,
    }));

    return {
      id:       product._id,
      category: categoryLabel,
      name:     product.name,
      image:    primaryImage,
      mrp:      product.mrp      ?? 0,
      price:    product.minPrice ?? 0,
      discount,
      colors:   colors.length > 0 ? colors : [{ hex: "#ccc", label: "" }],
      link:     `/product/${product._id}`,
    };
  });

  // use API data if available, else fall back to hardcoded products
  const products = apiMapped.length > 0 ? apiMapped : FALLBACK_PRODUCTS;

  const canPrev = start > 0;
  const canNext = start + VISIBLE < products.length;

  const prev = () => canPrev && setStart((s) => s - 1);
  const next = () => canNext && setStart((s) => s + 1);

  const toggleWish = (id) =>
    setWishlist((w) => ({ ...w, [id]: !w[id] }));

  const visible = products.slice(start, start + VISIBLE);

  return (
    <section className="bg-white py-10 px-10 font-[Arial,sans-serif]">
      <div className="max-w-[1280px] mx-auto">

        {/* Heading */}
        <h2 className="text-[16px] font-bold text-[#111] mb-5 tracking-wide">
          Trending Now
        </h2>

        {/* Skeleton loading */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex flex-col animate-pulse">
                <div className="w-full bg-gray-200 rounded-sm aspect-[3/4]" />
                <div className="h-2.5 bg-gray-200 rounded mt-3 w-1/3" />
                <div className="h-4 bg-gray-200 rounded mt-2 w-3/4" />
                <div className="h-3 bg-gray-200 rounded mt-2 w-1/2" />
                <div className="h-3 bg-gray-200 rounded mt-1 w-1/4" />
              </div>
            ))}
          </div>
        )}

        {/* Carousel row */}
        {!loading && (
          <div className="relative">

            {/* Left arrow */}
            {canPrev && (
              <button
                onClick={prev}
                className="absolute -left-5 top-1/2 -translate-y-1/2 z-10
                  w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md
                  flex items-center justify-center
                  hover:border-[#ee7361] hover:text-[#ee7361] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            {/* Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {visible.map((p) => (
                <Link
                  key={p.id}
                  to={p.link ?? "/"}
                  className="group flex flex-col cursor-pointer no-underline"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-sm bg-gray-50 aspect-[3/4]">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover object-top
                        transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Wishlist heart */}
                    <button
                      onClick={(e) => { e.preventDefault(); toggleWish(p.id); }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80
                        backdrop-blur-sm flex items-center justify-center shadow-sm
                        hover:bg-white transition-colors"
                    >
                      <svg
                        width="15" height="15" viewBox="0 0 24 24"
                        fill={wishlist[p.id] ? "#ee7361" : "none"}
                        stroke={wishlist[p.id] ? "#ee7361" : "#666"}
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>

                    {/* Discount badge */}
                    {p.discount > 0 && (
                      <div className="absolute top-3 left-3 bg-[#ee7361] text-white
                        text-[9px] font-bold uppercase px-1.5 py-[3px] rounded-sm tracking-wide">
                        {p.discount}% OFF
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="pt-3 flex flex-col gap-1">

                    {/* Category */}
                    <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                      {p.category}
                    </span>

                    {/* Name */}
                    <p className="text-[12.5px] font-medium text-[#111] leading-snug line-clamp-2 m-0">
                      {p.name}
                    </p>

                    {/* Pricing */}
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-[14px] font-bold text-[#111]">
                        ₹{p.price.toLocaleString()}
                      </span>
                      {p.discount > 0 && (
                        <>
                          <span className="text-[12px] text-gray-400 line-through">
                            ₹{p.mrp.toLocaleString()}
                          </span>
                          <span className="text-[11px] font-bold text-[#ee7361]">
                            {p.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>

                    {/* Colour swatches */}
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      {p.colors.map((c) => (
                        <div key={c.label} className="flex items-center gap-1">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-gray-200 inline-block"
                            style={{ background: c.hex }}
                          />
                          {c.label && (
                            <span className="text-[11px] text-gray-500">{c.label}</span>
                          )}
                        </div>
                      ))}
                    </div>

                  </div>
                </Link>
              ))}
            </div>

            {/* Right arrow */}
            {canNext && (
              <button
                onClick={next}
                className="absolute -right-5 top-1/2 -translate-y-1/2 z-10
                  w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md
                  flex items-center justify-center
                  hover:border-[#ee7361] hover:text-[#ee7361] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}

          </div>
        )}

      </div>
    </section>
  );
};

export default TrendingNow;