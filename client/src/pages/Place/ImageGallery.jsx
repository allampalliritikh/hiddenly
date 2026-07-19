import { useEffect, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

const ImageGallery = ({ images = [], placeName = "" }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!images.length) return null;

  const getImage = (image) => {
    if (typeof image === "string") return image;
    return image.url;
  };

  const remainingImages = images.length - 5;

  const closeGallery = () => {
  setSelectedImage(null);
};

const showNext = () => {
  setSelectedImage((prev) =>
    prev === images.length - 1 ? 0 : prev + 1
  );
};

const showPrevious = () => {
  setSelectedImage((prev) =>
    prev === 0 ? images.length - 1 : prev - 1
  );
};

useEffect(() => {
  const handleKeyDown = (e) => {
    if (selectedImage === null) return;

    if (e.key === "Escape") closeGallery();

    if (e.key === "ArrowRight") showNext();

    if (e.key === "ArrowLeft") showPrevious();
  };

  window.addEventListener(
    "keydown",
    handleKeyDown
  );

  return () =>
    window.removeEventListener(
      "keydown",
      handleKeyDown
    );
}, [selectedImage]);

  return (
    <>
      {/* Gallery */}
      <div className="relative grid gap-3 lg:grid-cols-4">
        {/* Hero */}
        <div className="lg:col-span-2 lg:row-span-2">
          <button
            onClick={() => setSelectedImage(0)}
            className="group h-full w-full overflow-hidden rounded-3xl"
          >
            <img
              src={getImage(images[0])}
              alt={placeName}
              className="h-[520px] w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        </div>

        {/* Small Images */}
        {images.slice(1, 5).map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index + 1)}
            className="group relative overflow-hidden rounded-2xl"
          >
            <img
              src={getImage(image)}
              alt={`${placeName}-${index}`}
              className="h-[254px] w-full object-cover transition duration-500 group-hover:scale-105"
            />

            {index === 3 && remainingImages > 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                <span className="text-3xl font-bold text-white">
                  +{remainingImages}
                </span>
              </div>
            )}
          </button>
        ))}

        {/* View All Photos */}

<button
  onClick={() => setSelectedImage(0)}
  className="absolute bottom-5 right-5 rounded-xl bg-black/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-black/90"
>
  📷 View all {images.length} photos
</button>
      </div>

      {/* Lightbox */}
      {/* Lightbox */}

{selectedImage !== null && (
  <div
    onClick={closeGallery}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6 backdrop-blur-md"
  >
    {/* Close */}

    <button
      onClick={closeGallery}
      className="absolute right-6 top-6 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
    >
      <FiX size={26} />
    </button>

    {/* Counter */}

    <div className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-black/50 px-5 py-2 text-sm font-semibold text-white backdrop-blur">
      {selectedImage + 1} / {images.length}
    </div>

    {/* Previous */}

    <button
      onClick={(e) => {
        e.stopPropagation();
        showPrevious();
      }}
      className="absolute left-6 rounded-full bg-white/10 p-4 text-white transition hover:bg-white/20"
    >
      <FiChevronLeft size={28} />
    </button>

    {/* Next */}

    <button
      onClick={(e) => {
        e.stopPropagation();
        showNext();
      }}
      className="absolute right-6 rounded-full bg-white/10 p-4 text-white transition hover:bg-white/20"
    >
      <FiChevronRight size={28} />
    </button>

    {/* Image */}

    <img
      onClick={(e) => e.stopPropagation()}
      src={getImage(images[selectedImage])}
      alt={placeName}
      className="max-h-[90vh] max-w-[90vw] rounded-3xl object-contain shadow-2xl transition-all duration-300"
    />
    {/* Thumbnails */}

<div
  onClick={(e) => e.stopPropagation()}
  className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3 overflow-x-auto rounded-2xl bg-black/40 p-3 backdrop-blur-md"
>
  {images.map((image, index) => (
    <button
      key={index}
      onClick={() => setSelectedImage(index)}
      className={`overflow-hidden rounded-xl transition ${
        selectedImage === index
          ? "ring-2 ring-cyan-400"
          : "opacity-60 hover:opacity-100"
      }`}
    >
      <img
        src={getImage(image)}
        alt={`${placeName}-${index}`}
        className="h-16 w-24 object-cover"
      />
    </button>
  ))}
</div>
  </div>
)}
    </>
  );
};

export default ImageGallery;