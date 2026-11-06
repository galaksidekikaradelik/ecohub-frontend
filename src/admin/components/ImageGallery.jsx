
import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function ImageGallery({ images = [], title = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  const previousImage = () => {
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setActiveIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const currentImage = images[activeIndex];

  const imageUrl =
    typeof currentImage === "string"
      ? currentImage
      : URL.createObjectURL(currentImage);

  return (
    <div className="content-gallery">
      <div className="content-gallery-main">
        <img src={imageUrl} alt={title} />

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="content-gallery-arrow prev"
              onClick={previousImage}
              aria-label="Əvvəlki şəkil"
            >
              <ChevronLeft />
            </button>

            <button
              type="button"
              className="content-gallery-arrow next"
              onClick={nextImage}
              aria-label="Növbəti şəkil"
            >
              <ChevronRight />
            </button>

            <span className="content-gallery-counter">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="content-gallery-thumbnails">
          {images.map((image, index) => {
            const src =
              typeof image === "string"
                ? image
                : URL.createObjectURL(image);

            return (
              <button
                type="button"
                key={index}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
              >
                <img src={src} alt={`${title} ${index + 1}`} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ImageGallery;
