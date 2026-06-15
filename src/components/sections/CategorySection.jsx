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

  const panels = [
    {
      cat: womenCat,
      fallbackTitle: "Women's Wedding Wear",
      fallbackSub: "Under ₹999",
      fallbackImg:
        "https://i.pinimg.com/736x/22/27/6e/22276e58928b282afcc75ca3506e5225.jpg",
    },
    {
      cat: menCat,
      fallbackTitle: "Kurtas For Men",
      fallbackSub: "All Under ₹699",
      fallbackImg:
        "https://i.pinimg.com/736x/0e/4d/d4/0e4dd463984c3d9d178120869d9f7eaa.jpg",
    },
  ];

  if (isLoading) {
    return (
      <section className="w-full max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[3px]">
          <div className="w-full h-[260px] sm:h-[380px] md:h-[440px] lg:h-[500px] bg-gray-200 animate-pulse" />
          <div className="w-full h-[260px] sm:h-[380px] md:h-[440px] lg:h-[500px] bg-gray-200 animate-pulse" />
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-[1280px] mx-auto">
      {/* grid: 1 col on mobile, 2 cols from sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[3px]">
        {panels.map(({ cat, fallbackTitle, fallbackSub, fallbackImg }, idx) => {
          const title    = cat?.name      || fallbackTitle;
          const image    = cat?.thumbnail || fallbackImg;
          const subtitle = cat?.startingPrice
            ? `All Under ₹${cat.startingPrice}`
            : fallbackSub;

          return (
            <div
              key={idx}
              className="relative w-full overflow-hidden cursor-pointer group bg-gray-100
                         h-[260px] sm:h-[380px] md:h-[440px] lg:h-[500px] xl:h-[540px]"
              onClick={() => navigate(`/search?q=${encodeURIComponent(title)}`)}
            >
              {/* Background image */}
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-center
                           transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-end
                              pb-7 sm:pb-10 md:pb-14 lg:pb-16 px-4 sm:px-6">

                <h2 className="text-white font-black uppercase text-center leading-tight
                               tracking-wide drop-shadow-lg m-0
                               text-[18px] sm:text-2xl md:text-3xl lg:text-4xl">
                  {title}
                </h2>

                <p className="text-white/90 font-semibold text-center mt-1.5 mb-4 drop-shadow-md m-0
                              text-[11px] sm:text-sm md:text-base lg:text-lg">
                  {subtitle}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/search?q=${encodeURIComponent(title)}`);
                  }}
                  className="bg-white text-[#111] font-semibold tracking-wide border-none cursor-pointer
                             transition-colors duration-200 hover:bg-[#ed7866] hover:text-white
                             text-[11px] sm:text-xs md:text-sm
                             px-5 sm:px-7 md:px-10
                             py-2 sm:py-2.5"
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