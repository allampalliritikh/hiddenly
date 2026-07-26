import {
  MapContainer,
  Marker,
  TileLayer,
} from "react-leaflet";
import {
  FiMapPin,
  FiNavigation,
  FiExternalLink,
} from "react-icons/fi";

const MapCard = ({ place }) => {
  if (
    !place?.location?.latitude ||
    !place?.location?.longitude
  ) {
    return null;
  }

  const latitude = Number(place.location.latitude);
  const longitude = Number(place.location.longitude);

  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
          <FiMapPin
            size={24}
            className="text-blue-600"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Location
          </h2>

          <p className="text-sm text-slate-500">
            Find this hidden place easily.
          </p>
        </div>
      </div>

      <div className="mb-6 overflow-hidden rounded-3xl">
        <MapContainer
          center={[latitude, longitude]}
          zoom={16}
          scrollWheelZoom={false}
          style={{
            height: "350px",
            width: "100%",
          }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={[latitude, longitude]} />
        </MapContainer>
      </div>

      <div className="mb-6 rounded-2xl bg-slate-50 p-5">
        <h3 className="mb-2 font-semibold text-slate-900">
          Address
        </h3>

        <p className="text-slate-600">
          {place.address}
        </p>

        <p className="text-slate-500">
          {place.city}, {place.state}, {place.country}
        </p>
      </div>

      <div className="flex flex-wrap gap-4">

        {place.googleMapsUrl && (
          <a
            href={place.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <FiExternalLink />
            Open in Google Maps
          </a>
        )}

        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-slate-700 transition hover:bg-slate-900 hover:text-white"
        >
          <FiNavigation />
          Get Directions
        </a>

      </div>
    </section>
  );
};

export default MapCard;