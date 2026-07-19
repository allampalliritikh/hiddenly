import Hero from "../../components/common/Hero";
import SearchSection from "../../components/common/SearchSection";
import CategoryChips from "../../components/common/CategoryChips";
import TrendingPlaces from "../../components/common/TrendingPlaces";

const Home = () => {
  return (
    <>
      <Hero />
      <SearchSection />
      <CategoryChips />
      <TrendingPlaces />
    </>
  );
};

export default Home;