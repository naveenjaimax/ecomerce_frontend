import ProductDetail from "../product/temprod";
import CategorySection from "../sections/CategorySection";
import Footer from "./Footer";
import Navbar from "./Navbar";
import NewArraivals from "./newarraivals";
import MoneyBackBanner from "./Section1";
import FurnishBanner from "./Section2";
import PromoBanner from "./section6";
import CuratedLooks from "./section7";
import TrendingNow from "./section8";
import EditorialGrid from "./setin5";
import ShopTheLook from "./setion4";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-bgMain min-h-screen flex flex-col">

      {/* NAVBAR */}
      <Navbar />




      {/* PAGE CONTENT */}
      <main className="flex-1">
        {children}
      </main>
      <NewArraivals />

      <CategorySection />


      {/* <ProductDetail /> */}

      {/* <FurnishBanner /> */}

      {/* <PromoBanner /> */}


      <EditorialGrid />
      <TrendingNow />
      <CuratedLooks />
      <ShopTheLook />

      <MoneyBackBanner />
      {/* FOOTER (later) */}
      <Footer />

    </div>
  );
};

export default MainLayout;