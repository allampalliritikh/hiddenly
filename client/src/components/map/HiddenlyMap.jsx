import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Circle,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import { FiCrosshair, FiMapPin, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";

import { placeService } from "../../services/place.service";

const DEFAULT_CENTER = [20.2961, 85.8245]; // Bhubaneswar fallback

const userIcon = L.divIcon({
  className: "",
  html: `<div style="
    width: 18px; height: 18px; border-radius: 9999px;
    background: #2563eb; border: 3px solid white;
    box-shadow: 0 0 0 4px rgba(37,99,235,0.25);
  "></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

// Recenters/flies the map imperatively when userLocation changes
const FlyToLocation = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 13, { duration: 1.2 });
    }
  }, [position, map]);

  return null;
};

const HiddenlyMap = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const [userLocation, setUserLocation] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState(null); // null = not in nearby mode
  const [radius, setRadius] = useState(10);
  const [locating, setLocating] = useState(false);

  const fetchAllPlaces = async () => {
    try {
      setLoading(true);

      const response = await placeService.getAllPlaces();

      setPlaces(response.data || []);
    } catch (err) {
      console.error("Failed to load places:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllPlaces();
  }, []);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error(
        "Geolocation isn't supported by your browser."
      );
      return;
    }

    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setUserLocation([lat, lng]);

        try {
          const response =
            await placeService.getNearbyPlaces(
              lat,
              lng,
              radius
            );

          setNearbyPlaces(response.data);
        } catch (err) {
          console.error(err);
          toast.error("Unable to load nearby places.");
        } finally {
          setLocating(false);
        }
      },
      (geoError) => {
        console.error("Geolocation error:", geoError);

        setLocating(false);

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
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const handleRadiusChange = async (newRadius) => {
    setRadius(newRadius);

    if (!userLocation) return;

    try {
      const response = await placeService.getNearbyPlaces(
        userLocation[0],
        userLocation[1],
        newRadius
      );

      setNearbyPlaces(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const clearNearby = () => {
    setUserLocation(null);
    setNearbyPlaces(null);
  };

  const displayedPlaces = nearbyPlaces ?? places;

  const validPlaces = displayedPlaces.filter(
    (place) =>
      place.location?.latitude != null &&
      place.location?.longitude != null
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* Map */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={
              nearbyPlaces
                ? clearNearby
                : handleUseMyLocation
            }
            disabled={locating}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition disabled:opacity-60 ${
              nearbyPlaces
                ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <FiCrosshair size={16} />
            {locating
              ? "Locating..."
              : nearbyPlaces
              ? "Show All Places"
              : "Use My Location"}
          </button>

          {nearbyPlaces && (
            <div className="flex items-center gap-3">
              <label className="text-sm text-slate-500">
                Radius: {radius} km
              </label>

              <input
                type="range"
                min="1"
                max="50"
                value={radius}
                onChange={(e) =>
                  handleRadiusChange(
                    Number(e.target.value)
                  )
                }
                className="w-40 accent-blue-600"
              />
            </div>
          )}
        </div>

        <div className="h-[600px] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
          <MapContainer
            center={DEFAULT_CENTER}
            zoom={13}
            scrollWheelZoom
            className="h-full w-full"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {userLocation && (
              <>
                <FlyToLocation position={userLocation} />

                <Marker
                  position={userLocation}
                  icon={userIcon}
                >
                  <Popup>You are here</Popup>
                </Marker>

                <Circle
                  center={userLocation}
                  radius={radius * 1000}
                  pathOptions={{
                    color: "#2563eb",
                    fillColor: "#2563eb",
                    fillOpacity: 0.06,
                    weight: 1,
                  }}
                />
              </>
            )}

            <MarkerClusterGroup chunkedLoading>
              {validPlaces.map((place) => (
                <Marker
                  key={place._id}
                  position={[
                    place.location.latitude,
                    place.location.longitude,
                  ]}
                >
                  <Popup>
                    <div className="w-48 space-y-1.5">
                      {place.images?.[0]?.url && (
                        <img
                          src={place.images[0].url}
                          alt={place.name}
                          className="mb-2 h-24 w-full rounded-lg object-cover"
                        />
                      )}

                      <h3 className="font-semibold text-slate-900">
                        {place.name}
                      </h3>

                      <p className="text-xs text-slate-500">
                        {place.category} · {place.city}
                      </p>

                      {place.distanceKm != null && (
                        <p className="text-xs font-medium text-blue-600">
                          {place.distanceKm.toFixed(1)} km
                          away
                        </p>
                      )}

                      <Link
                        to={`/place/${place._id}`}
                        className="mt-1 inline-block text-sm font-semibold text-blue-600 hover:underline"
                      >
                        View Place →
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MarkerClusterGroup>
          </MapContainer>
        </div>
      </div>

      {/* Nearby list panel */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-slate-900">
          {nearbyPlaces ? "Nearby Places" : "All Places"}
        </h3>

        <div className="max-h-[550px] space-y-3 overflow-y-auto pr-1">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-xl bg-slate-100"
              />
            ))
          ) : validPlaces.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              {nearbyPlaces
                ? "No places found within this radius."
                : "No places with a map location yet."}
            </p>
          ) : (
            validPlaces.map((place) => (
              <Link
                key={place._id}
                to={`/place/${place._id}`}
                className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50"
              >
                {place.images?.[0]?.url ? (
                  <img
                    src={place.images[0].url}
                    alt={place.name}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                    <FiMapPin
                      className="text-blue-600"
                      size={16}
                    />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {place.name}
                  </p>

                  <p className="truncate text-xs text-slate-500">
                    {place.distanceKm != null
                      ? `${place.distanceKm.toFixed(1)} km · `
                      : ""}
                    {place.city}
                  </p>
                </div>

                {place.averageRating > 0 && (
                  <div className="flex shrink-0 items-center gap-1 text-xs text-slate-500">
                    <FiStar className="fill-amber-400 text-amber-400" />
                    {place.averageRating}
                  </div>
                )}
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HiddenlyMap;