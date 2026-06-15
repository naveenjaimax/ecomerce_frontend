import Container from "../../components/layout/Container";
import CategorySection from "../../components/sections/CategorySection";
import HeroBanner from "../../components/sections/HeroBanner";
import NewArrivals from "../../components/layout/newarraivals";
import EditorialGrid from "../../components/layout/setin5";
import TrendingNow from "../../components/layout/section8";
import CuratedLooks from "../../components/layout/section7";
import ShopTheLook from "../../components/layout/setion4";
import MoneyBackBanner from "../../components/layout/Section1";

const Dashboard = () => {
  return (
    <div className="bg-bgMain">

      {/* HERO */}
      <section className="py-10">
        <Container>
          <HeroBanner />
        </Container>
      </section>

      <NewArrivals />
      <TrendingNow />

      <CategorySection />

      <EditorialGrid />
      <CuratedLooks />
      <ShopTheLook />
      {/* <MoneyBackBanner /> */}

    </div>
  );
};

export default Dashboard;