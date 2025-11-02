import React, { useState } from 'react';
import useFeedComposer from './hooks/useFeedComposer';
import FeedCard from './components/FeedCard';
import { Ad, PaidAd, Auction } from './types';

interface FeedContainerProps {
  adSize: 'small' | 'medium' | 'large';
  sortOption: string;
  onShowDetails: (ad: Ad | PaidAd | Auction) => void;
}

const FeedContainer: React.FC<FeedContainerProps> = ({ adSize, sortOption, onShowDetails }) => {
  const { feedItems: sortedFeedItems, isLoading } = useFeedComposer(sortOption);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setActiveCardId(prevId => (prevId === id ? null : id));
  };

  const feedCSS = `
    /* Base grid styles */
    .feed-grid {
      column-gap: 0;
    }
    .feed-grid > * {
      break-inside: avoid;
      margin-bottom: 0;
    }

    /* Small size -> more columns for higher density */
    .ad-size-small .feed-grid { column-count: 2; }
    @media (min-width: 768px) { .ad-size-small .feed-grid { column-count: 3; } }
    @media (min-width: 1024px) { .ad-size-small .feed-grid { column-count: 4; } }
    @media (min-width: 1280px) { .ad-size-small .feed-grid { column-count: 5; } }

    /* Medium size -> default columns */
    .ad-size-medium .feed-grid { column-count: 1; }
    @media (min-width: 768px) { .ad-size-medium .feed-grid { column-count: 2; } }
    @media (min-width: 1024px) { .ad-size-medium .feed-grid { column-count: 3; } }

    /* Large size -> fewer columns for larger items */
    .ad-size-large .feed-grid { column-count: 1; }
    @media (min-width: 1024px) { .ad-size-large .feed-grid { column-count: 2; } }
    
    /* Active Card Styles */
    .ad-card-active, .auction-card-active {
        transform: scale(1.05);
        border: 1px solid rgb(var(--maz-primary));
    }

    .auction-card-active .relative.p-4 {
        opacity: 0; /* Hide base content to show expanded */
    }
  `;

  if (isLoading) {
    return <div className="text-center text-maz-text-secondary py-10">Loading Feed...</div>;
  }

  return (
    <div className={`ad-size-${adSize}`}>
      <style>{feedCSS}</style>
      
      <div className="feed-grid">
        {sortedFeedItems.map(item => (
          <FeedCard
            key={item.id}
            item={item}
            isActive={activeCardId === item.id}
            onClick={() => handleCardClick(item.id)}
            onShowDetails={onShowDetails}
          />
        ))}
      </div>
    </div>
  );
};

export default FeedContainer;
