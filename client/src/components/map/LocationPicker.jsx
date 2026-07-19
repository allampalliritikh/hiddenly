import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

function MapClickHandler({ position, onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
      });
    },
  });

  return position ? <Marker position={position} /> : null;
}

function LocationPicker({
  latitude,
  longitude,
  onLocationSelect,
}) {
  const position =
    latitude && longitude
      ? [latitude, longitude]
      : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700">
      <MapContainer
        center={[20.2961, 85.8245]}
        zoom={13}
        className="h-96 w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler
          position={position}
          onLocationSelect={onLocationSelect}
        />
      </MapContainer>
    </div>
  );
}

export default LocationPicker;