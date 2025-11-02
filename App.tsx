import React, { useState, useEffect } from 'react';
import TradingFeed from './features/TradingFeed/TradingFeed';
import AiChat from './features/AiChat/AiChat';
import AdGallery from './features/AdGallery/AdGallery';
import FeedContainer from './features/Feed/FeedContainer';
import FloatingNav from './features/FloatingNav/FloatingNav';
import ChatPopup from './features/Chat/ChatPopup';
import AdDetailsOverlay from './features/AdDetails/AdDetailsOverlay';
import { Ad, PaidAd, Auction } from './features/Feed/types';

const App: React.FC = () => {
  const [isTradingFeedVisible, setIsTradingFeedVisible] = useState(false);
  const [isChatVisible, setIsChatVisible] = useState(false);
  const [adSize, setAdSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [sortOption, setSortOption] = useState<string>('popular');
  const [theme, setTheme] = useState<'light' | 'dark'>(
    localStorage.getItem('theme') as 'light' | 'dark' || 'light'
  );
  const [selectedAd, setSelectedAd] = useState<Ad | PaidAd | Auction | null>(null);
  const [chatContextAd, setChatContextAd] = useState<Ad | PaidAd | Auction | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const toggleTradingFeed = () => {
    setIsTradingFeedVisible(!isTradingFeedVisible);
  };

  const toggleChat = () => {
    setIsChatVisible(prevState => {
      // If we are closing the chat, clear the context
      if (prevState) {
        setChatContextAd(null);
      }
      return !prevState;
    });
  };
  
  const handleAdSizeChange = (size: 'small' | 'medium' | 'large') => {
    setAdSize(size);
  };

  const handleSortChange = (option: string) => {
    setSortOption(option);
  };

  const handleShowDetails = (ad: Ad | PaidAd | Auction) => {
    setSelectedAd(ad);
  };

  const handleCloseDetails = () => {
    setSelectedAd(null);
  };

  const handleContactSeller = () => {
    if (selectedAd) {
      setChatContextAd(selectedAd);
      setIsChatVisible(true);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-maz-bg font-sans flex flex-col items-center pb-4 sm:pb-6 md:pb-8 relative">
        {/* Fixed Top Header */}
        <header className="fixed top-0 left-0 right-0 w-full z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 flex justify-center items-center h-20">
              <AiChat />
          </div>
        </header>
        
        {/* AdGallery now sits directly under the header */}
        <AdGallery />
        
        <main className="w-full">
          <FeedContainer adSize={adSize} sortOption={sortOption} onShowDetails={handleShowDetails} />
        </main>

        <footer className="w-full max-w-6xl mt-8 text-center text-xs text-gray-500 px-4 sm:px-6 md:px-8">
          <p>&copy; 2024 MAZDADY. All rights reserved. User data is stored on-device.</p>
        </footer>
      </div>

      {/* FloatingNav now handles the trading feed toggle */}
      <FloatingNav 
        onTradingClick={toggleTradingFeed} 
        onChatClick={toggleChat}
        onAdSizeChange={handleAdSizeChange}
        onThemeToggle={toggleTheme}
        onSortChange={handleSortChange}
      />
      
      {/* Trading Feed Overlay */}
      {isTradingFeedVisible && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-[60] flex items-center justify-center p-4 animate-fade-in"
          onClick={toggleTradingFeed}
        >
          <div 
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={toggleTradingFeed}
              className="absolute -top-4 -right-4 bg-maz-surface text-maz-text rounded-full p-2 z-10 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Close Trading Feed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <TradingFeed />
          </div>
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            .animate-fade-in {
              animation: fade-in 0.3s ease-out forwards;
            }
          `}</style>
        </div>
      )}

      {/* Chat Popup Overlay */}
      {isChatVisible && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-[9999] flex items-center justify-center p-4 animate-fade-in"
          onClick={toggleChat}
        >
          <div 
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <ChatPopup onClose={toggleChat} adTitle={chatContextAd?.title} adId={chatContextAd?.id} />
          </div>
        </div>
      )}

      {/* Ad Details Overlay */}
      <AdDetailsOverlay ad={selectedAd} onClose={handleCloseDetails} onContactSeller={handleContactSeller} />
    </>
  );
};

export default App;