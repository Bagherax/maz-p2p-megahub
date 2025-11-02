import React, { useState, useRef } from 'react';
import { Ad } from '../types';

interface AdCardProps {
  data: Ad;
  isActive: boolean;
  onClick: () => void;
  onShowDetails: () => void;
}

const AdCard: React.FC<AdCardProps> = ({ data, isActive, onClick, onShowDetails }) => {
  const [isFollowed, setIsFollowed] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Refs for drag detection on the carousel
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / clientWidth);
      setCurrentImageIndex(index);
    }
  };
  
  // --- Drag detection logic for the carousel ---
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    startXRef.current = e.clientX;
    // Capture pointer events to track movement outside the element
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    // If we've moved more than a few pixels, it's a drag
    if (Math.abs(e.clientX - startXRef.current) > 5) {
      isDraggingRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };
  
  const handleCarouselClick = (e: React.MouseEvent) => {
    // If the user was dragging, stop this click from propagating to the parent card's onClick
    if (isDraggingRef.current) {
      e.stopPropagation();
    }
  };
  // --- End of drag detection logic ---

  const adCardCss = `
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `;

  return (
    <div 
      className={`bg-maz-surface overflow-hidden transition-all duration-500 ease-in-out transform cursor-pointer ${isActive ? 'ad-card-active' : ''}`}
      onClick={onClick}
    >
      <style>{adCardCss}</style>
      <div className="relative">
        <div 
          ref={scrollRef}
          className="w-full h-32 flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={handleCarouselClick}
        >
          {data.imageUrls.map((url, index) => (
            <img 
              key={index} 
              src={url} 
              alt={`${data.title} ${index + 1}`} 
              className="w-full h-full object-cover flex-shrink-0 snap-start" 
            />
          ))}
        </div>
        <div className="absolute bottom-2 left-0 right-0 flex justify-center items-center space-x-1.5 z-10 pointer-events-none">
          {data.imageUrls.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                currentImageIndex === index ? 'bg-white scale-125 shadow-sm' : 'bg-white/50'
              }`}
            ></div>
          ))}
        </div>
        <div className="absolute top-2 right-2 flex flex-col space-y-2 z-10">
            {/* Follow Icon */}
            <button
                onClick={(e) => { e.stopPropagation(); setIsFollowed(!isFollowed); }}
                className={`p-1.5 bg-black/25 backdrop-blur-sm rounded-full transition-colors ${isFollowed ? 'text-sky-400' : 'text-white/80 hover:text-white'}`}
                aria-label="Follow"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
            </button>
            {/* Favorite Icon */}
            <button
                onClick={(e) => { e.stopPropagation(); setIsFavorited(!isFavorited); }}
                className={`p-1.5 bg-black/25 backdrop-blur-sm rounded-full transition-colors ${isFavorited ? 'text-sky-400' : 'text-white/80 hover:text-white'}`}
                aria-label="Favorite"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
            </button>
            {/* Verified Icon */}
            <button
                onClick={(e) => { e.stopPropagation(); setIsVerified(!isVerified); }}
                className={`p-1.5 bg-black/25 backdrop-blur-sm rounded-full transition-colors ${isVerified ? 'text-sky-400' : 'text-white/80 hover:text-white'}`}
                aria-label="Verified"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </button>
        </div>
      </div>
      <div 
        className="p-4 h-24 flex flex-col justify-between"
      >
        <div>
          <h3 className="font-semibold text-maz-text truncate">{data.title}</h3>
          <p className="text-maz-primary font-bold mt-1">${data.price}</p>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <img src={data.user.avatarUrl} alt={data.user.name} className="w-6 h-6 rounded-full mr-2" />
                <span className="text-sm text-maz-text-secondary">{data.user.name}</span>
            </div>
            <div 
                className="text-sm font-semibold text-maz-primary"
                aria-expanded={isActive}
                aria-controls={`ad-details-${data.id}`}
            >
                {isActive ? 'Less' : 'More'}
            </div>
        </div>
      </div>
      
      {/* Expanded Content - shown when active */}
      <div id={`ad-details-${data.id}`} className={`transition-all duration-500 ease-in-out overflow-hidden ${isActive ? 'max-h-96' : 'max-h-0'}`}>
        <div className="p-4 pt-0">
          <hr className="mb-4 border-gray-200 dark:border-gray-700" />
          <p className="text-sm text-maz-text-secondary mb-4 line-clamp-3">{data.description}</p>
          <button 
            onClick={(e) => { e.stopPropagation(); onShowDetails(); }}
            className="w-full bg-maz-primary text-white py-2 rounded-md font-semibold hover:bg-opacity-90 transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdCard;