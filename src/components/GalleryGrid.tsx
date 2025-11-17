import { useState } from "react";
import { Link } from "react-router-dom";
import Lightbox from "./Lightbox";

interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  link?: string;
}

interface GalleryGridProps {
  items: GalleryItem[];
  enableLightbox?: boolean;
}

const GalleryGrid = ({ items, enableLightbox = false }: GalleryGridProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageClick = (index: number) => {
    if (enableLightbox) {
      setCurrentImageIndex(index);
      setLightboxOpen(true);
    }
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => {
        const content = (
          <>
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                hoveredIndex === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                {item.link && (
                  <p className="text-sm text-white/90">Click to view gallery →</p>
                )}
              </div>
            </div>
          </>
        );

        return item.link && !enableLightbox ? (
          <Link
            key={index}
            to={item.link}
            className="relative aspect-[4/5] overflow-hidden rounded-lg group cursor-pointer block"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {content}
          </Link>
        ) : (
          <div
            key={index}
            className="relative aspect-[4/5] overflow-hidden rounded-lg group cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleImageClick(index)}
          >
            {content}
          </div>
        );
      })}
      
      {lightboxOpen && (
        <Lightbox
          images={items.map(item => ({ src: item.src, alt: item.alt }))}
          currentIndex={currentImageIndex}
          onClose={() => setLightboxOpen(false)}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}
    </div>
  );
};

export default GalleryGrid;
