import { createContext, useContext, useEffect, useState } from "react";
import { placeService } from "../services/place.service";

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);

        const hasSearch = searchQuery.trim() !== "";
        const hasCategory = selectedCategory !== "";

        if (!hasSearch && !hasCategory) {
          setSearchResults([]);
          return;
        }

        let response;

        if (hasSearch) {
          response = await placeService.searchPlaces(searchQuery);
        } else {
          response = await placeService.getAllPlaces({
            category: selectedCategory,
          });
        }

        let places = response.data;

        if (hasCategory && hasSearch) {
          places = places.filter(
            (place) =>
              place.category.toLowerCase() ===
              selectedCategory.toLowerCase()
          );
        }

        setSearchResults(places);
      } catch (error) {
        console.error(error);
      } finally {
        setSearchLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery,

        selectedCategory,
        setSelectedCategory,

        searchResults,
        searchLoading,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);