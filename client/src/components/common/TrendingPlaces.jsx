import { useEffect, useState } from "react";
import { placeService } from "../../services/place.service";
import { useSearch } from "../../context/SearchContext";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import PlaceGrid from "./PlaceGrid";

const TrendingPlaces = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {
    searchQuery,
    searchResults,
    searchLoading,
  } = useSearch();

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setLoading(true);

        const response = await placeService.getAllPlaces();

        setPlaces(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load places.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  const displayedPlaces =
    searchQuery.trim() !== "" ? searchResults : places;

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Discover"
          title={
            searchQuery
              ? `Search Results for "${searchQuery}"`
              : "Trending Places"
          }
          description="Explore hidden gems recommended by locals."
          action={
            <Button variant="secondary">
              View All
            </Button>
          }
        />

        <PlaceGrid
          places={displayedPlaces}
          loading={loading || searchLoading}
          error={error}
        />
      </div>
    </section>
  );
};

export default TrendingPlaces;