import PageHeader from "../../components/ui/PageHeader";
import SearchSection from "../../components/common/SearchSection";
import CategoryChips from "../../components/common/CategoryChips";
import TrendingPlaces from "../../components/common/TrendingPlaces";

const Explore = () => {
  return (
    <>
      <PageHeader
        title="Explore Hidden Places"
        subtitle="Discover authentic cafés, viewpoints, street food, weekend trips, and hidden gems recommended by locals."
      />

      <SearchSection />

      <CategoryChips />

      <TrendingPlaces />
    </>
  );
};

export default Explore;