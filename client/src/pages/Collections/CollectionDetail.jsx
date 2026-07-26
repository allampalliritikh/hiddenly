import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiFolder,
  FiLock,
  FiMapPin,
  FiTrash2,
  FiUser,
} from "react-icons/fi";
import toast from "react-hot-toast";

import { collectionService } from "../../services/collection.service";
import { useAuth } from "../../context/AuthContext";

const CollectionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currentUserId = user?.id || user?._id;

  const fetchCollection = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await collectionService.getCollectionById(id);

      setCollection(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load this collection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isOwner =
    collection &&
    currentUserId === collection.owner._id;

  const handleRemovePlace = async (placeId) => {
    try {
      await collectionService.removePlaceFromCollection(
        id,
        placeId
      );

      setCollection((prev) => ({
        ...prev,
        places: prev.places.filter(
          (p) => p._id !== placeId
        ),
      }));

      toast.success("Removed from collection.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to remove place."
      );
    }
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="h-40 animate-pulse rounded-3xl bg-slate-100" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <FiFolder
          size={32}
          className="mx-auto mb-4 text-slate-300"
        />

        <h2 className="text-2xl font-semibold text-slate-900">
          {error}
        </h2>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Go Back
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
      >
        <FiArrowLeft />
        Back
      </button>

      <div className="mb-10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold text-slate-900">
              {collection.name}
            </h1>

            {collection.isPrivate && (
              <FiLock className="text-slate-400" />
            )}
          </div>

          <p className="mt-2 flex items-center gap-2 text-slate-500">
            {collection.owner.avatar ? (
              <img
                src={collection.owner.avatar}
                alt=""
                className="h-6 w-6 rounded-full object-cover"
              />
            ) : (
              <FiUser size={14} />
            )}
            by @{collection.owner.username} ·{" "}
            {collection.places.length} place
            {collection.places.length !== 1 ? "s" : ""}
          </p>

          {collection.description && (
            <p className="mt-3 max-w-2xl text-slate-600">
              {collection.description}
            </p>
          )}
        </div>
      </div>

      {collection.places.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
          <FiFolder
            size={32}
            className="mx-auto mb-4 text-slate-300"
          />

          <p className="text-lg font-semibold text-slate-900">
            No places in this collection yet
          </p>

          <p className="mt-2 text-slate-500">
            Add places from their detail page using
            "Add to Collection".
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collection.places.map((place) => (
            <div
              key={place._id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div
                onClick={() =>
                  navigate(`/place/${place._id}`)
                }
                className="relative h-44 cursor-pointer overflow-hidden"
              >
                <img
                  src={
                    place.images?.[0]?.url ||
                    "https://placehold.co/600x400"
                  }
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                {isOwner && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemovePlace(place._id);
                    }}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xl transition hover:bg-red-500"
                    title="Remove from collection"
                  >
                    <FiTrash2 size={15} />
                  </button>
                )}
              </div>

              <div
                onClick={() =>
                  navigate(`/place/${place._id}`)
                }
                className="cursor-pointer p-5"
              >
                <p className="truncate font-semibold text-slate-900">
                  {place.name}
                </p>

                <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-500">
                  <FiMapPin size={13} />
                  {place.city}, {place.state}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CollectionDetail;