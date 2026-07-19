import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMapPin, FiUpload, FiInfo } from "react-icons/fi";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { placeService } from "../../services/place.service";

function AddPlace() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
  name: "",
  category: "",
  description: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  budget: "",
  bestTime: "",
  googleMapsUrl: "",
  location: {
    latitude: null,
    longitude: null,
  },
  images: [],
});

const [isVerifying, setIsVerifying] = useState(false);
const [locationVerified, setLocationVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "images") {
      setFormData((prev) => ({
        ...prev,
        images: [...files],
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVerifyLocation = async () => {
  if (!formData.googleMapsUrl) {
    return alert("Paste a Google Maps link");
  }

  try {
    setIsVerifying(true);

    const response =
      await placeService.verifyLocation(
        formData.googleMapsUrl
      );

    const location = response.data;

    setFormData((prev) => ({
      ...prev,
      name: prev.name || location.placeName,
      address: location.address,
      city: location.city,
      state: location.state,
      country: location.country,
      location: {
        latitude: location.latitude,
        longitude: location.longitude,
      },
    }));

    setLocationVerified(true);
  } catch (err) {
    alert(
      err.response?.data?.message ||
        "Unable to verify location"
    );
  } finally {
    setIsVerifying(false);
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!locationVerified) {
  return alert("Please verify the location first.");
}

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("address", formData.address);
      data.append("city", formData.city);
      data.append("state", formData.state);
      data.append("country", formData.country);
      data.append("budget", formData.budget);
      data.append("bestTime", formData.bestTime);
      data.append(
  "googleMapsUrl",
  formData.googleMapsUrl
);

      data.append("latitude", formData.location.latitude);
      data.append("longitude", formData.location.longitude);

      formData.images.forEach((image) => {
        data.append("images", image);
      });

      const response = await placeService.createPlace(data);

      alert("Place created successfully!");

      navigate(`/place/${response.data._id}`);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to create place."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">
            Add a Hidden Place
          </h1>

          <p className="mt-3 text-slate-400">
            Share an amazing local spot with the Hiddenly community.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-2xl backdrop-blur">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <section>
              <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
                <FiInfo />
                Basic Information
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Place Name"
                  readOnly={locationVerified}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
                />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
                >
                  <option value="">Choose Category</option>
                  <option>Cafe</option>
                  <option>Restaurant</option>
                  <option>Street Food</option>
                  <option>Date Spot</option>
                  <option>Photography Spot</option>
                  <option>Sunrise Point</option>
                  <option>Sunset Point</option>
                  <option>Park</option>
                  <option>Beach</option>
                  <option>Market</option>
                  <option>Event</option>
                  <option>Other</option>
                </select>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Describe this place..."
                  className="col-span-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
                />
              </div>
            </section>

            {/* Address */}
            <section>
              <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
                <FiMapPin />
                Address
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                />

                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                />

                <input
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                />

                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Country"
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                />
              </div>
            </section>

            {/* Upload */}
            <section>
              <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
                <FiUpload />
                Upload Images
              </h2>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-700 p-10 text-center hover:border-cyan-500">
                <FiUpload
                  size={42}
                  className="mb-4 text-cyan-400"
                />

                <p className="text-white">
                  Click to upload images
                </p>

                <span className="mt-2 text-sm text-slate-400">
                  JPG, PNG • Multiple images supported
                </span>

                <input
                  name="images"
                  type="file"
                  multiple
                  onChange={handleChange}
                  className="hidden"
                />
              </label>

              {formData.images.length > 0 && (
                <p className="mt-3 text-cyan-400">
                  {formData.images.length} image(s) selected
                </p>
              )}
            </section>

            {/* Location */}
<section>
  <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
    <FiMapPin />
    Location
  </h2>

  <div className="space-y-4">
    <input
      type="text"
      name="googleMapsUrl"
      value={formData.googleMapsUrl}
      onChange={handleChange}
      placeholder="Paste Google Maps link..."
      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
    />

    <button
      type="button"
      onClick={handleVerifyLocation}
      disabled={isVerifying}
      className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-60"
    >
      {isVerifying
        ? "Verifying..."
        : "Verify Location"}
    </button>

    {locationVerified && (
      <div className="space-y-4 rounded-2xl border border-green-500/30 bg-green-500/10 p-5">
        <div>
          <h3 className="text-lg font-semibold text-green-400">
            ✅ Location Verified
          </h3>

          <p className="mt-2 text-slate-300">
            {formData.address}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl">
          <MapContainer
            center={[
              formData.location.latitude,
              formData.location.longitude,
            ]}
            zoom={16}
            style={{
              height: "300px",
              width: "100%",
            }}
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker
              position={[
                formData.location.latitude,
                formData.location.longitude,
              ]}
            />
          </MapContainer>
        </div>
      </div>
    )}
  </div>
</section>

            <button
  type="submit"
  disabled={!locationVerified}
  className="w-full rounded-2xl bg-cyan-500 py-4 text-lg font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
>
  Publish Place
</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddPlace;