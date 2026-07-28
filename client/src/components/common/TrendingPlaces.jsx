import { useEffect, useState } from "react";
import { FiCompass, FiMapPin, FiTrendingUp, FiUser } from "react-icons/fi";
import toast from "react-hot-toast";

import { placeService } from "../../services/place.service";
import { useSearch } from "../../context/SearchContext";
import { useAuth } from "../../context/AuthContext";
import SectionHeader from "../ui/SectionHeader";
import PlaceGrid from "./PlaceGrid";

const TrendingPlaces = () => {
  const { isAuthenticated } = useAuth();

  const {
    searchQuery,
    selectedCategory,
    searchResults,
    searchLoading,
  } = useSearch();

  const [tab, setTab] = useState("trending");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);

  const isOverridden =
    searchQuery.trim() !== "" || selectedCategory !== "";

  const fetchTab = async (activeTab) => {
    try {
      setLoading(true);
      setError("");

      if (activeTab === "trending") {
        const response =
          await placeService.getTrendingPlaces(8);
        setPlaces(response.data);
      } else if (activeTab === "personalized") {
        const response =
          await placeService.getPersonalizedPlaces(8);
        setPlaces(response.data);
      } else if (activeTab === "nearby") {
        if (!navigator.geolocation) {
          toast.error(
            "Geolocation isn't supported by your browser."
          );
          setPlaces([]);
          return;
        }

        setLocating(true);

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const response =
                await placeService.getNearbyPlaces(
                  position.coords.latitude,
                  position.coords.longitude,
                  25
                );

              setPlaces(response.data);
            } catch (err) {
              console.error(err);
              setError("Failed to load nearby places.");
            } finally {
              setLocating(false);
              setLoading(false);
            }
          },
          (geoError) => {
            console.error(
              "Geolocation error:",
              geoError
            );

            if (geoError.code === 1) {
              toast.error(
                "Location access is blocked for this site. Check your browser's site settings and allow location."
              );
            } else if (geoError.code === 2) {
              toast.error(
                "Your location couldn't be determined. Check that Location Services are enabled for your browser in your OS settings."
              );
            } else {
              toast.error(
                "Location request timed out. Please try again."
              );
            }

            setLocating(false);
            setLoading(false);
          },
          {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 60000,
          }
        );

        return; // loading state resolved in the callback above
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load places.");
    } finally {
      if (activeTab !== "nearby") {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (isOverridden) return;

    fetchTab(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, isOverridden]);

  const TABS = [
    {
      id: "trending",
      label: "Trending",
      icon: FiTrendingUp,
    },
    ...(isAuthenticated
      ? [
          {
            id: "personalized",
            label: "For You",
            icon: FiUser,
          },
        ]
      : []),
    {
      id: "nearby",
      label: "Near You",
      icon: FiMapPin,
    },
  ];

  const displayedPlaces = isOverridden
    ? searchResults
    : places;

  const displayedLoading = isOverridden
    ? searchLoading
    : loading || locating;

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Discover"
          title={
            searchQuery
              ? `Search Results for "${searchQuery}"`
              : selectedCategory
              ? `${selectedCategory} Places`
              : "Recommended For You"
          }
          description="Explore hidden gems recommended by locals."
          action={
            !isOverridden && (
              <div className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
                {TABS.map((t) => {
                  const Icon = t.icon;
                  const isActive = tab === t.id;

                  return (
                    <button
                      key={t.id}
                      onClick={() => setTab(t.id)}
                      className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={14} />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            )
          }
        />

        {!isOverridden &&
          tab === "nearby" &&
          !locating &&
          !loading &&
          places.length === 0 &&
          !error && (
            <div className="mb-8 flex items-center gap-3 rounded-2xl border border-dashed border-blue-200 bg-blue-50 p-5 text-sm text-blue-700">
              <FiCompass size={18} className="shrink-0" />
              Allow location access to see hidden gems
              near you.
            </div>
          )}

        <PlaceGrid
          places={displayedPlaces}
          loading={displayedLoading}
          error={error}
        />
      </div>
    </section>
  );
};

export default TrendingPlaces;