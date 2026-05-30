import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Instagram } from "lucide-react";
import { GALLERY_PHOTOS } from "../data";

export default function GallerySection() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Keyboard navigation for Ligthbox
  useEffect(() => {
    if (selectedPhotoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhotoIndex(null);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIndex]);

  const handleNext = () => {
    setSelectedPhotoIndex((prev) => 
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  };

  const handlePrev = () => {
    setSelectedPhotoIndex((prev) => 
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  return (
    <section id="gallery" className="bg-cream-deep py-24 px-[8%] block relative">
      {/* HEADER */}
      <div className="text-center max-w-4xl mx-auto mb-14">
        <div className="label-decor justify-center mb-4">
          THE GALLERY
        </div>
        <h2 className="font-cormorant text-[clamp(40px,6vw,70px)] font-light italic text-teak">
          See It to Believe It
        </h2>
      </div>

      {/* RESPONSIVE CSS COLUMNS MASONRY GRID */}
      <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-3.5 space-y-3.5 select-none">
        {GALLERY_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => setSelectedPhotoIndex(index)}
            className="gallery-image-hover relative rounded-xl overflow-hidden cursor-pointer group break-inside-avoid shadow-inner border border-amber/10 bg-cream-card block"
          >
            {/* Image layer */}
            <img
              src={photo.url}
              alt={photo.title}
              className={`w-full ${photo.aspect} object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              loading="lazy"
            />

            {/* Amber golden tint hover overlay */}
            <div className="absolute inset-0 bg-amber/12 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

            {/* Centered Zoom Icon Reveal */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-350 z-20">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                <ZoomIn className="w-5 h-5" />
              </div>
            </div>

            {/* Bottom Caption strip slide-up */}
            <div className="absolute bottom-0 left-0 w-full bg-cream/95 py-3.5 px-4.5 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out z-20 border-t border-amber/5">
              <span className="font-jost text-[11px] font-semibold tracking-[0.15em] text-teak-mid uppercase block">
                {photo.title}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* EXPLORE INSTAGRAM DIRECT CHANNEL */}
      <div className="text-center mt-12">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-jost text-[13px] font-medium text-amber hover:text-amber-hover border-b border-transparent hover:border-amber transition-all duration-300"
        >
          <Instagram className="w-4 h-4" />
          Explore more on Instagram
        </a>
      </div>

      {/* IMMERSIVE CUSTOM LIGHTBOX MODAL OVERLAY */}
      {selectedPhotoIndex !== null && (
        <div className="fixed inset-0 bg-ink/96 z-50 flex flex-col items-center justify-center p-4 backdrop-blur-[10px]">
          {/* Close Action on top right header */}
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 hover:border-amber hover:bg-white/10 text-amber hover:text-amber-hover transition-all z-50 cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Swipe / Nav Actions */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-amber hover:bg-white/10 text-amber hover:text-amber-hover transition-all z-50 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-amber hover:bg-white/10 text-amber hover:text-amber-hover transition-all z-50 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Centered current picture showcase */}
          <div className="relative max-w-4xl max-h-[75vh] w-full h-full flex items-center justify-center select-none shrink">
            <img
              src={GALLERY_PHOTOS[selectedPhotoIndex].url}
              alt={GALLERY_PHOTOS[selectedPhotoIndex].title}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-white/10"
            />
          </div>

          {/* Lower caption metadata index */}
          <div className="text-center mt-6 z-40">
            <h4 className="font-jost text-[14px] font-semibold text-white tracking-[0.1em] uppercase mb-1">
              {GALLERY_PHOTOS[selectedPhotoIndex].title}
            </h4>
            <span className="font-jost text-[12px] font-light text-cream/60">
              {selectedPhotoIndex + 1} / {GALLERY_PHOTOS.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
