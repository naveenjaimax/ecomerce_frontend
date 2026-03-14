// const categories = [
//   { id: 1, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf0?w=400&q=80", label: "Girls Dresses",        price: "299" },
//   { id: 2, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80", label: "Men's Casuals",        price: "499" },
//   { id: 3, image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80", label: "Men's Formals",        price: "699" },
//   { id: 4, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=80", label: "Boys T-Shirts",        price: "199" },
//   { id: 5, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80", label: "Women's Ethnicwear",   price: "499" },
//   { id: 6, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80", label: "Women's Westernwear",  price: "399" },
// ];

// const CategorySection = () => (
//   <>
//     <style>{`
//       .cs-section {
//         background: #fff;
//         padding: 40px 24px 48px;
//         font-family: Arial, sans-serif;
//       }

//       /* CATEGORIES heading */
//       .cs-heading {
//         text-align: center;
//         font-size: clamp(20px, 3vw, 28px);
//         font-weight: 900;
//         letter-spacing: 4px;
//         color: #111;
//         text-transform: uppercase;
//         margin: 0 0 32px;
//       }

//       /* Horizontal rule under heading */
//       .cs-heading-rule {
//         width: 60px;
//         height: 3px;
//         background: #ee7361;
//         margin: 10px auto 36px;
//         border: none;
//       }

//       /* 6-column grid */
//       .cs-grid {
//         display: grid;
//         grid-template-columns: repeat(6, 1fr);
//         gap: 14px;
//         max-width: 1280px;
//         margin: 0 auto;
//       }

//       /* Each card */
//       .cs-card {
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         cursor: pointer;
//       }

//       /* Image wrapper — keeps aspect ratio, clips image */
//       .cs-img-wrap {
//         position: relative;
//         width: 100%;
//         padding-top: 130%;          /* tall portrait ratio */
//         border-radius: 6px;
//         overflow: hidden;
//         background: #f5f5f5;
//       }

//       .cs-img-wrap img {
//         position: absolute;
//         inset: 0;
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//         object-position: top center;
//         display: block;
//         transition: transform 0.4s ease;
//       }
//       .cs-card:hover .cs-img-wrap img {
//         transform: scale(1.05);
//       }

//       /* Yellow price badge — bottom left of image */
//       .cs-badge {
//         position: absolute;
//         bottom: 0;
//         left: 0;
//         background: #ee7361;
//         padding: 6px 10px 8px;
//         border-radius: 0 6px 0 0;
//         display: flex;
//         flex-direction: column;
//         align-items: flex-start;
//         line-height: 1;
//         min-width: 72px;
//       }
//       .cs-badge-starts {
//         font-size: 9px;
//         font-weight: 700;
//         letter-spacing: 1px;
//         text-transform: uppercase;
//         color: #111;
//         margin-bottom: 2px;
//       }
//       .cs-badge-price {
//         font-size: 20px;
//         font-weight: 900;
//         color: #111;
//         letter-spacing: -0.5px;
//       }
//       .cs-badge-price span {
//         font-size: 14px;
//         font-weight: 800;
//       }

//       /* Label under card */
//       .cs-label {
//         margin-top: 12px;
//         font-size: 11px;
//         font-weight: 800;
//         letter-spacing: 0.8px;
//         text-transform: uppercase;
//         color: #111;
//         text-align: center;
//         text-decoration: underline;
//         text-underline-offset: 3px;
//         line-height: 1.4;
//       }

//       /* Divider line below all labels */
//       .cs-divider {
//         max-width: 1280px;
//         margin: 28px auto 0;
//         border: none;
//         border-top: 1px solid #e5e5e5;
//       }

//       /* ── Responsive ── */
//       @media (max-width: 1024px) {
//         .cs-grid { grid-template-columns: repeat(3, 1fr); gap: 16px; }
//       }
//       @media (max-width: 600px) {
//         .cs-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
//         .cs-badge-price { font-size: 16px; }
//         .cs-label { font-size: 10px; }
//       }
//       @media (max-width: 380px) {
//         .cs-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; }
//       }
//     `}</style>

//     <section className="cs-section">

//       {/* Heading + yellow underline */}
//       <h2 className="cs-heading">Categories</h2>
//       <hr className="cs-heading-rule" />

//       {/* Cards grid */}
//       <div className="cs-grid">
//         {categories.map((cat) => (
//           <div className="cs-card" key={cat.id}>

//             {/* Image + badge */}
//             <div className="cs-img-wrap">
//               <img src={cat.image} alt={cat.label} />

//               {/* STARTS ₹XXX badge */}
//               <div className="cs-badge">
//                 <span className="cs-badge-starts">Starts</span>
//                 <span className="cs-badge-price">
//                   <span>₹</span>{cat.price}
//                 </span>
//               </div>
//             </div>

//             {/* Category name */}
//             <p className="cs-label">{cat.label}</p>

//           </div>
//         ))}
//       </div>

//       {/* Bottom divider line */}
//       <hr className="cs-divider" />

//     </section>
//   </>
// );

// export default CategorySection;

import { useNavigate } from "react-router-dom";
import { useGetCategroriesQuery } from "../sections/categroryapisice";

const CategorySection = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetCategroriesQuery();

  const allCategories = data?.data || [];

  const womenCat = allCategories.find(
    (cat) =>
      cat.parent === null &&
      cat.isActive &&
      cat.name.toLowerCase().includes("women")
  );

  const menCat = allCategories.find(
    (cat) =>
      cat.parent === null &&
      cat.isActive &&
      cat.name.toLowerCase().includes("men") &&
      !cat.name.toLowerCase().includes("women")
  );

  if (isLoading) {
    return (
      <div className="flex w-full h-[480px] gap-[3px]">
        <div className="flex-1 bg-gray-200 animate-pulse" />
        <div className="flex-1 bg-gray-200 animate-pulse" />
      </div>
    );
  }

  const panels = [
    {
      cat: womenCat,
      fallbackTitle: "Women's Wedding Wear",
      fallbackSub: "Under ₹999",
      fallbackImg:
        "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80",
    },
    {
      cat: menCat,
      fallbackTitle: "Kurtas For Men",
      fallbackSub: "All Under ₹699",
      fallbackImg:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
    },
  ];

  return (
    <section className="w-full max-w-[1280px] mx-auto">
      <div className="flex gap-[3px]">
        {panels.map(({ cat, fallbackTitle, fallbackSub, fallbackImg }, idx) => {
          const title    = cat?.name      || fallbackTitle;
          const image    = cat?.thumbnail || fallbackImg;
          const subtitle = cat?.startingPrice
            ? `All Under ₹${cat.startingPrice}`
            : fallbackSub;

          return (
            <div
              key={idx}
              className="relative flex-1 overflow-hidden cursor-pointer group bg-gray-100 h-[480px]"
              onClick={() => navigate(`/search?q=${encodeURIComponent(title)}`)}
            >
              {/* ── Background image ── */}
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-center
                  transition-transform duration-700 group-hover:scale-105"
              />

              {/* ── Dark gradient overlay from bottom ── */}
              <div className="absolute inset-0 bg-gradient-to-t
                from-black/70 via-black/30 to-transparent" />

              {/* ── Content — centered horizontally, positioned at bottom 30% ── */}
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 px-6">

                {/* Title */}
                <h2
                  className="text-white font-black uppercase text-center m-0 leading-tight"
                  style={{
                    fontSize: "clamp(22px, 3vw, 42px)",
                    letterSpacing: "1px",
                    fontFamily: "Arial, sans-serif",
                    textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                  }}
                >
                  {title}
                </h2>

                {/* Subtitle */}
                <p
                  className="text-white font-semibold text-center mt-2 mb-5 m-0"
                  style={{
                    fontSize: "clamp(14px, 1.5vw, 20px)",
                    textShadow: "0 1px 6px rgba(0,0,0,0.5)",
                  }}
                >
                  {subtitle}
                </p>

                {/* Shop Now button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/search?q=${encodeURIComponent(title)}`);
                  }}
                  className="bg-white text-[#111] text-[14px] font-semibold
                    px-10 py-2.5 border-none cursor-pointer
                    hover:bg-[#ee7361] hover:text-white
                    transition-colors duration-200 tracking-wide"
                >
                  Shop Now
                </button>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CategorySection;