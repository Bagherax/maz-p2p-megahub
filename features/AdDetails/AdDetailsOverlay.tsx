import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ad, PaidAd, Auction } from '../Feed/types';

type AdDetails = Ad | PaidAd | Auction;

interface AdDetailsOverlayProps {
  ad: AdDetails | null;
  onClose: () => void;
  onContactSeller: () => void;
}

const AdDetailsOverlay: React.FC<AdDetailsOverlayProps> = ({ ad, onClose, onContactSeller }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    // Reset to the first image whenever a new ad is selected
    setSelectedImageIndex(0);
  }, [ad]);


  const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const panelVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } 
    },
    exit: { 
      y: "100%", 
      opacity: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
    }
  };
  
  const imageUrls = ad?.imageUrls || [];
  const selectedImageUrl = imageUrls[selectedImageIndex] || 'https://via.placeholder.com/600x600';

  return (
    <AnimatePresence>
      {ad && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex flex-col justify-end"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="bg-maz-surface text-maz-text w-full max-w-4xl mx-auto rounded-t-2xl shadow-2xl relative"
            style={{ height: 'calc(100vh - 80px)' }} // 80px for the top header
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={onClose}
                className="bg-maz-surface/80 text-maz-text rounded-full p-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Close details"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            <div className="h-full overflow-y-auto p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Image Section */}
                    <div>
                        <img src={selectedImageUrl} alt={ad.title} className="w-full h-auto aspect-square object-cover rounded-lg shadow-md mb-4" />
                        <div className="flex space-x-2 overflow-x-auto pb-2">
                           {imageUrls.map((url, index) => (
                                <img
                                    key={index}
                                    src={url}
                                    alt={`Thumbnail ${index + 1}`}
                                    className={`w-20 h-20 object-cover rounded-md cursor-pointer transition-all duration-200 flex-shrink-0 ${selectedImageIndex === index ? 'ring-2 ring-maz-primary' : 'opacity-60 hover:opacity-100'}`}
                                    onClick={() => setSelectedImageIndex(index)}
                                />
                           ))}
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col">
                        <h2 className="text-2xl md:text-3xl font-bold text-maz-text mb-2">{ad.title}</h2>
                        <span className="text-sm text-maz-text-secondary mb-4">{ad.category} &middot; {ad.location}</span>
                        
                        <p className="text-3xl font-extrabold text-maz-primary mb-6">${ad.price}</p>
                        
                        <div className="flex-grow mb-6">
                             <h3 className="font-semibold text-maz-text mb-2 border-b pb-2">Description</h3>
                             <p className="text-maz-text-secondary leading-relaxed">{ad.description} This is a placeholder for a longer description to show how the content would flow within the panel. It can contain details, specifications, and other relevant information about the product or service being advertised.</p>
                        </div>
                       
                        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
                             <h3 className="font-semibold text-maz-text mb-3">Seller Information</h3>
                             <div className="flex items-center">
                                 <img src={ad.user.avatarUrl} alt={ad.user.name} className="w-12 h-12 rounded-full mr-4" />
                                 <div>
                                     <p className="font-semibold text-maz-text">{ad.user.name}</p>
                                     <button onClick={onContactSeller} className="text-sm text-maz-primary hover:underline">Contact Seller</button>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdDetailsOverlay;