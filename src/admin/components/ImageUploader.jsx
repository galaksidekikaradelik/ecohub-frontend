
import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";

function ImageUploader({ images = [], onChange, multiple = true }) {
  const [previews, setPreviews] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    const nextPreviews = images.map((image) => {
      if (typeof image === "string") {
        return { src: image, name: image.split("/").pop() };
      }

      return {
        src: URL.createObjectURL(image),
        name: image.name,
        file: image
      };
    });

    setPreviews(nextPreviews);

    return () => {
      nextPreviews.forEach((item) => {
        if (item.file) URL.revokeObjectURL(item.src);
      });
    };
  }, [images]);

  const handleFiles = (event) => {
    const selected = Array.from(event.target.files || []);
    if (!selected.length) return;

    const nextImages = multiple
      ? [...images, ...selected]
      : [selected[0]];

    onChange?.(nextImages);
    event.target.value = "";
  };

  const removeImage = (index) => {
    onChange?.(images.filter((_, i) => i !== index));
  };

  return (
    <div className="admin-image-uploader">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleFiles}
        hidden
      />

      <button
        type="button"
        className="admin-upload-zone"
        onClick={() => inputRef.current?.click()}
      >
        <span className="admin-upload-icon">
          <Upload size={23} />
        </span>
        <strong>Şəkil yükləmək üçün kliklə</strong>
        <small>PNG, JPG və WEBP formatları</small>
      </button>

      {previews.length > 0 && (
        <div className="admin-image-grid">
          {previews.map((image, index) => (
            <div className="admin-image-preview" key={`${image.name}-${index}`}>
              <img src={image.src} alt={image.name || "Seçilmiş şəkil"} />

              <button
                type="button"
                onClick={() => removeImage(index)}
                aria-label="Şəkli sil"
                title="Şəkli sil"
              >
                <Trash2 size={16} />
              </button>

              <span>{index + 1}</span>
            </div>
          ))}
        </div>
      )}

      {previews.length === 0 && (
        <div className="admin-upload-empty">
          <ImagePlus size={20} />
          <span>Hələ şəkil seçilməyib</span>
        </div>
      )}
    </div>
  );
}

export default ImageUploader;
