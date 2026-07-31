import { useEffect, useState } from "react";

import toast from "react-hot-toast";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  FiMapPin,
  FiUpload,
  FiInfo,
  FiCheckSquare,
} from "react-icons/fi";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { placeService } from "../../services/place.service";
import { showGamificationToast } from "../../utils/gamificationToast";

function AddPlace() {
  const navigate = useNavigate();

  const { id } = useParams();

  const isEditMode = Boolean(id);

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
    parking: false,
    wifi: false,
    dateFriendly: false,
    familyFriendly: false,
    accessibility: false,
    petFriendly: false,
    mustTry: [],
    hiddenTips: [],
    photographyScore: 5,
    googleMapsUrl: "",
    location: {
      latitude: null,
      longitude: null,
    },
    images: [],
    existingImages: [],
  });

  const [isVerifying, setIsVerifying] = useState(false);
  const [locationVerified, setLocationVerified] = useState(false);
  const [mustTryInput, setMustTryInput] = useState("");
  const [hiddenTipInput, setHiddenTipInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditMode) return;

    const loadPlace = async () => {
      try {
        const response = await placeService.getPlaceById(id);

        const place = response.data;

        setFormData({
          name: place.name || "",
          category: place.category || "",
          description: place.description || "",
          address: place.address || "",
          city: place.city || "",
          state: place.state || "",
          country: place.country || "India",
          budget: (place.budget || "").replace(
            /^\s*₹\s*/,
            ""
          ),
          bestTime: place.bestTime || "",
          parking: place.parking || false,
          wifi: place.wifi || false,
          dateFriendly: place.dateFriendly || false,
          familyFriendly: place.familyFriendly || false,
          accessibility: place.accessibility || false,
          petFriendly: place.petFriendly || false,
          mustTry: place.mustTry || [],
          hiddenTips: place.hiddenTips || [],
          photographyScore: place.photographyScore || 5,
          googleMapsUrl: place.googleMapsUrl || "",
          location: {
            latitude: place.location?.latitude ?? null,
            longitude: place.location?.longitude ?? null,
          },
          images: [],
          existingImages: place.images || [],
        });

        setLocationVerified(true);
      } catch (err) {
        toast.error("Failed to load place.");
        navigate("/");
      }
    };

    loadPlace();
  }, [id, isEditMode, navigate]);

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
  [name]:
    e.target.type === "checkbox"
      ? e.target.checked
      : value,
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

const addMustTry = () => {
  const value = mustTryInput.trim();

  if (!value) return;

  if (formData.mustTry.includes(value)) {
    return toast.error("Already added");
  }

  setFormData((prev) => ({
    ...prev,
    mustTry: [...prev.mustTry, value],
  }));

  setMustTryInput("");
};

const addHiddenTip = () => {
  const value = hiddenTipInput.trim();

  if (!value) return;

  if (formData.hiddenTips.includes(value)) {
    return toast.error("Tip already added");
  }

  setFormData((prev) => ({
    ...prev,
    hiddenTips: [...prev.hiddenTips, value],
  }));

  setHiddenTipInput("");
};

const removeHiddenTip = (tip) => {
  setFormData((prev) => ({
    ...prev,
    hiddenTips: prev.hiddenTips.filter((t) => t !== tip),
  }));
};

const removeMustTry = (item) => {
  setFormData((prev) => ({
    ...prev,
    mustTry: prev.mustTry.filter((i) => i !== item),
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!locationVerified && !isEditMode) {
  return toast.error("Please verify the location first.");
}

  try {
    setIsSubmitting(true);

    const data = new FormData();

    data.append("name", formData.name);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("address", formData.address);
    data.append("city", formData.city);
    data.append("state", formData.state);
    data.append("country", formData.country);
    data.append(
      "budget",
      formData.budget.trim()
        ? `₹${formData.budget.trim()}`
        : ""
    );
    data.append("bestTime", formData.bestTime);
    data.append("photographyScore", formData.photographyScore);

data.append("parking", formData.parking);
data.append("wifi", formData.wifi);
data.append("dateFriendly", formData.dateFriendly);
data.append("familyFriendly", formData.familyFriendly);
data.append("accessibility", formData.accessibility);
data.append("petFriendly", formData.petFriendly);
data.append("mustTry", JSON.stringify(formData.mustTry));
data.append("hiddenTips", JSON.stringify(formData.hiddenTips));
data.append(
  "existingImages",
  JSON.stringify(formData.existingImages)
);
    data.append("googleMapsUrl", formData.googleMapsUrl);

    data.append("latitude", formData.location.latitude);
    data.append("longitude", formData.location.longitude);

    formData.images.forEach((image) => {
      data.append("images", image);
    });

    const response = isEditMode
  ? await placeService.updatePlace(id, data)
  : await placeService.createPlace(data);

    toast.success(
  isEditMode
    ? "Place updated successfully!"
    : "Place published successfully!"
);

    if (!isEditMode) {
      showGamificationToast(response.gamification);
    }

    const placeId = isEditMode
  ? id
  : response.data._id;

navigate(`/place/${placeId}`);
  } catch (error) {
    console.error(error);

    toast.error(
  error.response?.data?.message ||
    (isEditMode
      ? "Failed to update place."
      : "Failed to create place.")
);
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900">
  {isEditMode
    ? "Edit Hidden Place"
    : "Add a Hidden Place"}
</h1>

          <p className="mt-3 text-slate-500">
  {isEditMode
    ? "Update your place details."
    : "Share an amazing local spot with the Hiddenly community."}
</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <section>
              <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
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
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                  className="col-span-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </section>

            {/* Address */}
            <section>
              <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
                <FiMapPin />
                Address
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />

                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />

                <input
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />

                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Country"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />
              </div>
            </section>

            {/* Upload */}
            <section>
              <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
                <FiUpload />
                Upload Images
              </h2>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center hover:border-blue-400">
                <FiUpload
                  size={42}
                  className="mb-4 text-blue-600"
                />

                <p className="text-slate-900 font-medium">
                  Click to upload images
                </p>

                <span className="mt-2 text-sm text-slate-500">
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
                <p className="mt-3 text-blue-600">
                  {formData.images.length} image(s) selected
                </p>
              )}
              {isEditMode && formData.existingImages.length > 0 && (
  <div className="mt-8">
    <h3 className="mb-4 text-lg font-semibold text-slate-900">
      Existing Images
    </h3>

    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {formData.existingImages.map((image, index) => (
        <div
          key={image.publicId || index}
          className="group relative overflow-hidden rounded-2xl"
        >
          <img
            src={image.url}
            alt={`Place ${index + 1}`}
            className="h-40 w-full object-cover"
          />

          <button
            type="button"
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                existingImages: prev.existingImages.filter(
                  (_, i) => i !== index
                ),
              }))
            }
            className="absolute right-2 top-2 rounded-full bg-red-600 px-3 py-1 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  </div>
)}
            </section>

            {/* Location */}
<section>
  <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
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
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    />

    <button
  type="button"
  onClick={handleVerifyLocation}
  disabled={isVerifying || isSubmitting}
  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
>
  {isVerifying ? "Verifying..." : "Verify Location"}
</button>

    {locationVerified && (
      <div className="space-y-4 rounded-2xl border border-green-200 bg-green-50 p-5">
        <div>
          <h3 className="text-lg font-semibold text-green-700">
            ✅ Location Verified
          </h3>

          <p className="mt-2 text-slate-600">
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

{/* Place Details */}
<section>
  <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
    <FiInfo />
    Place Details
  </h2>

  <div className="grid gap-6 md:grid-cols-3">
    <div>
      <label className="mb-2 block text-sm text-slate-500">
        Budget
      </label>

      <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
        <span className="pl-4 pr-1 font-semibold text-slate-500 select-none">
          ₹
        </span>

        <input
          type="text"
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          placeholder="500 for two"
          className="w-full bg-transparent py-3 pr-4 text-slate-900 outline-none"
        />
      </div>
    </div>

    <div>
      <label className="mb-2 block text-sm text-slate-500">
        Best Time
      </label>

      <select
        name="bestTime"
        value={formData.bestTime}
        onChange={handleChange}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        <option value="">Select</option>
        <option>Morning</option>
        <option>Afternoon</option>
        <option>Evening</option>
        <option>Night</option>
        <option>Anytime</option>
      </select>
    </div>

    <div>
      <label className="mb-2 block text-sm text-slate-500">
        Photography Score ({formData.photographyScore}/10)
      </label>

      <input
        type="range"
        name="photographyScore"
        min="1"
        max="10"
        value={formData.photographyScore}
        onChange={handleChange}
        className="w-full accent-blue-600"
      />
    </div>
  </div>
</section>

{/* Features */}
<section>
  <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
    <FiCheckSquare />
    Features
  </h2>

  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {[
      { label: "Parking", name: "parking" },
      { label: "Wi-Fi", name: "wifi" },
      { label: "Date Friendly", name: "dateFriendly" },
      { label: "Family Friendly", name: "familyFriendly" },
      { label: "Accessibility", name: "accessibility" },
      { label: "Pet Friendly", name: "petFriendly" },
    ].map((feature) => (
      <label
        key={feature.name}
        className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 hover:border-blue-400"
      >
        <input
          type="checkbox"
          name={feature.name}
          checked={formData[feature.name]}
          onChange={handleChange}
          className="h-5 w-5 accent-blue-600"
        />

        <span className="text-slate-900">{feature.label}</span>
      </label>
    ))}
  </div>
</section>

{/* Must Try */}
<section>
  <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
    <FiInfo />
    Must Try
  </h2>

  <div className="space-y-4">
    <div className="flex gap-3">
      <input
        type="text"
        value={mustTryInput}
        onChange={(e) => setMustTryInput(e.target.value)}
        placeholder="e.g. Cold Coffee"
        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addMustTry();
          }
        }}
      />

      <button
        type="button"
        onClick={addMustTry}
        className="rounded-xl bg-blue-600 px-6 font-semibold text-white shadow-sm hover:bg-blue-700"
      >
        Add
      </button>
    </div>

    {formData.mustTry.length > 0 && (
      <div className="flex flex-wrap gap-3">
        {formData.mustTry.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => removeMustTry(item)}
            className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-700 transition hover:bg-red-50 hover:text-red-600"
          >
            {item} ✕
          </button>
        ))}
      </div>
    )}
  </div>
</section>

{/* Hidden Tips */}
<section>
  <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900">
    <FiInfo />
    Hidden Tips
  </h2>

  <p className="mb-4 text-sm text-slate-500">
    Share insider tips that only locals usually know.
  </p>

  <div className="space-y-4">
    <div className="flex gap-3">
      <input
        type="text"
        value={hiddenTipInput}
        onChange={(e) => setHiddenTipInput(e.target.value)}
        placeholder="e.g. Visit before sunset for the best view"
        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addHiddenTip();
          }
        }}
      />

      <button
        type="button"
        onClick={addHiddenTip}
        className="rounded-xl bg-blue-600 px-6 font-semibold text-white shadow-sm transition hover:bg-blue-700"
      >
        Add
      </button>
    </div>

    {formData.hiddenTips.length > 0 && (
      <div className="flex flex-wrap gap-3">
        {formData.hiddenTips.map((tip) => (
          <button
            key={tip}
            type="button"
            onClick={() => removeHiddenTip(tip)}
            className="rounded-2xl bg-amber-500/20 px-4 py-2 text-sm text-amber-300 transition hover:bg-red-500/20 hover:text-red-300"
          >
            {tip} ✕
          </button>
        ))}
      </div>
    )}
  </div>
</section>

            <button
  type="submit"
  disabled={(!locationVerified && !isEditMode) || isSubmitting}
  className="w-full rounded-2xl bg-blue-600 py-4 text-lg font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
>
  {isSubmitting
  ? isEditMode
    ? "Updating..."
    : "Publishing..."
  : isEditMode
  ? "Update Place"
  : "Publish Place"}
</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddPlace;