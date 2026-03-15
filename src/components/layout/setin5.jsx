import { Link } from "react-router-dom";
import { useGetTopSellersQuery } from "../sections/categroryapisice";

// ── Fallback dummy cards shown when API returns no data ──
const DUMMY_CARDS = [
  {
    id:       "dummy-1",
    image:    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    title:    "Voyage Edit",
    subtitle: "Escape into effortless style",
    link:     "/",
  },
  {
    id:       "dummy-2",
    image:    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    title:    "Refined Textured Edit",
    subtitle: "Tailored lines meet artful expression",
    link:     "/",
  },
  {
    id:       "dummy-3",
    image:    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    title:    "Move & Play",
    subtitle: "Bright comfort crafted for little explorers",
    link:     "/",
  },
  {
    id:       "dummy-4",
    image:    "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
    title:    "New Launch – Truly SMA",
    subtitle: "Rustic modernism & effortless styles",
    link:     "/",
  },
];

const EditorialGrid = () => {
  const { data, isLoading } = useGetTopSellersQuery(4);

  // real response: { success, message, data: [...] }
  const apiProducts = data?.data || [];

  // map real products into card shape
  const apiCards = apiProducts.slice(0, 4).map((product) => {
    const primaryImage = [...(product.images || [])]
      .sort((a, b) =>
        a.isPrimary === b.isPrimary
          ? a.sortOrder - b.sortOrder
          : a.isPrimary ? -1 : 1
      )[0]?.url || "";

    return {
      id:       product._id,
      image:    primaryImage,
      title:    product.name,
      subtitle: product.shortDescription || product.brand || "",
      link:     `/product/${product._id}`,
    };
  });

  // if API returned no data use the 4 dummy cards as fallback
  const cards = apiCards.length > 0 ? apiCards : DUMMY_CARDS;

  return (
    <section className="bg-white py-10 px-6 pb-14">

      {/* Heading */}
      <div className="max-w-[900px] mx-auto mb-8">
        <h2 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] m-0">
          Top Sellers
        </h2>
        <div className="w-[40px] h-[3px] bg-[#ee7361] mt-1.5" />
      </div>

      <div className="max-w-[900px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">

        {/* Loading skeletons — always 4 */}
        {isLoading && [1, 2, 3, 4].map(i => (
          <div key={i} className="relative animate-pulse">
            <div className="w-full rounded bg-gray-200" style={{ paddingTop: "75%" }} />
            <div className="-mt-12 mx-3 relative z-10 bg-white rounded shadow-sm p-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        ))}

        {/* Cards — real data or dummy fallback, always 4 */}
        {!isLoading && cards.map((card) => (
          <div key={card.id} className="relative group cursor-pointer">

            {/* Image */}
            <div
              className="relative w-full rounded overflow-hidden bg-[#f5f5f5]"
              style={{ paddingTop: "75%" }}
            >
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover object-top
                    transition-transform duration-400 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                    stroke="#ccc" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                </div>
              )}
            </div>

            {/* Info card — overlaps bottom of image */}
            <div className="relative z-10 -mt-12 mx-3 bg-white rounded shadow-sm px-4 pt-3.5 pb-4">
              <h3 className="text-[15px] font-semibold text-[#111] leading-snug m-0 mb-1">
                {card.title}
              </h3>
              <p className="text-[12px] text-gray-500 leading-snug m-0 mb-2.5 line-clamp-2">
                {card.subtitle}
              </p>
              <Link
                to={card.link}
                className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#111]
                  no-underline border-b border-[#111] pb-[1px]
                  hover:opacity-50 transition-opacity duration-150"
              >
                Shop Now
              </Link>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default EditorialGrid;