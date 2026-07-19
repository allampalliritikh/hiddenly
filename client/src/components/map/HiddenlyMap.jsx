import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import { placeService } from "../../services/place.service";

const HiddenlyMap = () => {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const data = await placeService.getAllPlaces();

        setPlaces(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load places:", err);
      }
    };

    fetchPlaces();
  }, []);

  return (
    <div className="h-[600px] w-full overflow-hidden rounded-3xl border border-white/10">
      <MapContainer
        center={[20.2961, 85.8245]}
        zoom={13}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {places.map((place) => {
          if (
            place.location?.latitude == null ||
            place.location?.longitude == null
          ) {
            return null;
          }

          return (
            <Marker
              key={place._id}
              position={[
                place.location.latitude,
                place.location.longitude,
              ]}
            >
              <Popup>
                <div className="space-y-2">
                  <h3 className="font-semibold">
                    {place.name}
                  </h3>

                  <p>{place.category}</p>

                  <p>
                    {place.city}, {place.state}
                  </p>

                  <Link
                    to={`/place/${place._id}`}
                    className="text-cyan-500 hover:underline"
                  >
                    View Place →
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default HiddenlyMap;