import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export interface CarouselItem {
  src: string;
  caption: string;
  darkSrc?: string;
}

interface ImageCarouselProps {
  items: CarouselItem[];
}

export function ImageCarousel({ items }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    if (isHovered || lightboxOpen) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4000); // 4 second intervals
    
    return () => clearInterval(timer);
  }, [isHovered, lightboxOpen, items.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const currentItem = items[currentIndex];

  return (
    <>
      <div 
        className="carousel-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          className="carousel-track" 
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {items.map((item, idx) => (
            <div className="carousel-slide" key={idx}>
              {item.darkSrc ? (
                <>
                  <img src={item.darkSrc} alt={item.caption} className="carousel-img adaptive-img-dark" />
                  <img src={item.src} alt={item.caption} className="carousel-img adaptive-img-light" />
                </>
              ) : (
                <img src={item.src} alt={item.caption} className="carousel-img" />
              )}
            </div>
          ))}
        </div>
        
        {/* Navigation Overlays */}
        <div className="carousel-timer">
          <svg width="24" height="24">
            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
            {(!isHovered && !lightboxOpen) && (
              <circle 
                cx="12" cy="12" r="10" 
                stroke="white" strokeWidth="2" fill="none" 
                strokeDasharray="62.8" 
                className="timer-circle-animate"
                key={currentIndex} 
              />
            )}
          </svg>
        </div>

        <button className="carousel-btn carousel-btn-left" onClick={goToPrevious}>
          <ChevronLeft size={24} />
        </button>
        
        <button className="carousel-btn carousel-btn-right" onClick={goToNext}>
          <ChevronRight size={24} />
        </button>
        
        <button className="carousel-btn carousel-btn-expand" onClick={() => setLightboxOpen(true)}>
          <Maximize2 size={20} />
        </button>
        
        {/* Caption */}
        <div className="carousel-caption">
          {currentItem.caption}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={() => setLightboxOpen(false)}>
          <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>
            <X size={32} />
          </button>
          
          <button 
            className="carousel-btn carousel-btn-left" 
            style={{ position: 'fixed', left: '20px', width: '48px', height: '48px', zIndex: 10000 }} 
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
          >
            <ChevronLeft size={32} />
          </button>
          
          <button 
            className="carousel-btn carousel-btn-right" 
            style={{ position: 'fixed', right: '20px', width: '48px', height: '48px', zIndex: 10000 }} 
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
          >
            <ChevronRight size={32} />
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            {currentItem.darkSrc ? (
              <>
                <img src={currentItem.darkSrc} alt={currentItem.caption} className="lightbox-img adaptive-img-dark" />
                <img src={currentItem.src} alt={currentItem.caption} className="lightbox-img adaptive-img-light" />
              </>
            ) : (
              <img src={currentItem.src} alt={currentItem.caption} className="lightbox-img" />
            )}
            <div className="lightbox-caption">{currentItem.caption}</div>
          </div>
        </div>
      )}
    </>
  );
}
