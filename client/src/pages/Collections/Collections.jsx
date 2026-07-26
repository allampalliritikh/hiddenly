import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiFolder, FiLock, FiPlus, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";

import { collectionService } from "../../services/collection.service";
import PageHeader from "../../components/ui/PageHeader";

const Collections = () => {
  const navigate = useNavigate();

  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [creating, setCreating] = useState(false);

  const fetchCollections = async () => {
    try {
      setLoading(true);

      const response =
        await collectionService.getMyCollections();

      setCollections(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load your collections.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Give your collection a name.");
      return;
    }

    try {
      setCreating(true);

      await collectionService.createCollection({
        name: name.trim(),
        isPrivate,
      });

      toast.success("Collection created!");

      setName("");
      setIsPrivate(false);
      setShowCreate(false);

      fetchCollections();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create collection."
      );
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();

    if (
      !window.confirm(
        "Delete this collection? This won't delete the places in it."
      )
    ) {
      return;
    }

    try {
      await collectionService.deleteCollection(id);

      toast.success("Collection deleted.");

      setCollections((prev) =>
        prev.filter((c) => c._id !== id)
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete collection."
      );
    }
  };

  return (
    <>
      <PageHeader
        title="My Collections"
        subtitle="Organize saved places into your own curated lists."
      >
        <button
          onClick={() => setShowCreate((v) => !v)}
          className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <FiPlus />
          New Collection
        </button>
      </PageHeader>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          {showCreate && (
            <form
              onSubmit={handleCreate}
              className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-end"
            >
              <div className="flex-1">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Collection name
                </label>

                <input
                  autoFocus
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="e.g. Weekend Getaways"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <label className="flex items-center gap-2 pb-2.5 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) =>
                    setIsPrivate(e.target.checked)
                  }
                  className="h-4 w-4 accent-blue-600"
                />
                Private
              </label>

              <button
                type="submit"
                disabled={creating}
                className="rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
              >
                {creating ? "Creating..." : "Create"}
              </button>
            </form>
          )}

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-48 animate-pulse rounded-3xl bg-slate-100"
                />
              ))}
            </div>
          ) : collections.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
              <FiFolder
                size={32}
                className="mx-auto mb-4 text-slate-300"
              />

              <p className="text-lg font-semibold text-slate-900">
                No collections yet
              </p>

              <p className="mt-2 text-slate-500">
                Create one to start organizing your
                favorite places.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {collections.map((c) => (
                <div
                  key={c._id}
                  onClick={() =>
                    navigate(`/collections/${c._id}`)
                  }
                  className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="grid h-32 grid-cols-2 gap-0.5 bg-slate-100">
                    {c.places.slice(0, 4).length > 0 ? (
                      c.places
                        .slice(0, 4)
                        .map((p) => (
                          <img
                            key={p._id}
                            src={
                              p.images?.[0]?.url ||
                              "https://placehold.co/200x200"
                            }
                            alt={p.name}
                            className="h-full w-full object-cover"
                          />
                        ))
                    ) : (
                      <div className="col-span-2 flex items-center justify-center">
                        <FiFolder
                          size={28}
                          className="text-slate-300"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between p-5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-semibold text-slate-900">
                          {c.name}
                        </p>

                        {c.isPrivate && (
                          <FiLock
                            size={13}
                            className="shrink-0 text-slate-400"
                          />
                        )}
                      </div>

                      <p className="text-sm text-slate-500">
                        {c.places.length} place
                        {c.places.length !== 1 ? "s" : ""}
                      </p>
                    </div>

                    <button
                      onClick={(e) =>
                        handleDelete(e, c._id)
                      }
                      className="rounded-full p-2 text-slate-300 opacity-0 transition group-hover:opacity-100 hover:bg-red-50 hover:text-red-600"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Collections;