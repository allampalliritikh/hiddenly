import { useEffect, useState } from "react";
import { FiX, FiPlus, FiFolder, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";

import { collectionService } from "../../services/collection.service";

const AddToCollectionModal = ({ placeId, onClose }) => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const [addedIds, setAddedIds] = useState([]);

  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  const fetchCollections = async () => {
    try {
      setLoading(true);

      const response =
        await collectionService.getMyCollections();

      setCollections(response.data);

      // Pre-mark collections that already contain this place
      const already = response.data
        .filter((c) =>
          c.places.some((p) => p._id === placeId)
        )
        .map((c) => c._id);

      setAddedIds(already);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load your collections.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAdd = async (collectionId) => {
    if (addingId) return;

    try {
      setAddingId(collectionId);

      await collectionService.addPlaceToCollection(
        collectionId,
        placeId
      );

      setAddedIds((prev) => [...prev, collectionId]);

      toast.success("Added to collection.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to add to collection."
      );
    } finally {
      setAddingId(null);
    }
  };

  const handleCreateAndAdd = async (e) => {
    e.preventDefault();

    if (!newName.trim()) {
      toast.error("Give your collection a name.");
      return;
    }

    try {
      setCreating(true);

      const response =
        await collectionService.createCollection({
          name: newName.trim(),
        });

      const newCollection = response.data;

      await collectionService.addPlaceToCollection(
        newCollection._id,
        placeId
      );

      setCollections((prev) => [
        { ...newCollection, places: [] },
        ...prev,
      ]);

      setAddedIds((prev) => [
        ...prev,
        newCollection._id,
      ]);

      setNewName("");
      setShowCreate(false);

      toast.success(
        `Created "${newCollection.name}" and added this place.`
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create collection."
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <h3 className="text-xl font-bold text-slate-900">
            Save to Collection
          </h3>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4">
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 animate-pulse rounded-2xl bg-slate-100"
                />
              ))}
            </div>
          ) : (
            <>
              {collections.length === 0 && !showCreate && (
                <p className="py-6 text-center text-slate-500">
                  You don't have any collections yet.
                </p>
              )}

              {collections.map((c) => {
                const isAdded = addedIds.includes(c._id);

                return (
                  <button
                    key={c._id}
                    onClick={() =>
                      !isAdded && handleAdd(c._id)
                    }
                    disabled={
                      isAdded || addingId === c._id
                    }
                    className="flex w-full items-center justify-between gap-3 rounded-2xl p-3 text-left transition hover:bg-slate-50 disabled:cursor-default"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                        <FiFolder className="text-blue-600" />
                      </div>

                      <div>
                        <p className="font-medium text-slate-900">
                          {c.name}
                        </p>

                        <p className="text-xs text-slate-500">
                          {c.places.length} place
                          {c.places.length !== 1
                            ? "s"
                            : ""}
                        </p>
                      </div>
                    </div>

                    {isAdded ? (
                      <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                        <FiCheck /> Added
                      </span>
                    ) : addingId === c._id ? (
                      <span className="text-sm text-slate-400">
                        ...
                      </span>
                    ) : (
                      <FiPlus className="text-slate-400" />
                    )}
                  </button>
                );
              })}
            </>
          )}

          {showCreate ? (
            <form
              onSubmit={handleCreateAndAdd}
              className="mt-3 flex gap-2 border-t border-slate-100 pt-4"
            >
              <input
                autoFocus
                value={newName}
                onChange={(e) =>
                  setNewName(e.target.value)
                }
                placeholder="Collection name"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="submit"
                disabled={creating}
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
              >
                {creating ? "..." : "Create"}
              </button>
            </form>
          ) : (
            <button
              onClick={() => setShowCreate(true)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 p-3 font-medium text-blue-600 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <FiPlus />
              New Collection
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddToCollectionModal;