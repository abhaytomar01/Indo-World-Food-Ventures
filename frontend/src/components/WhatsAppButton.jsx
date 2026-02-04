import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { companyInfo } from '../data/mock';

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show button after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    // Show tooltip after 3 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    // Hide tooltip after 8 seconds
    const hideTooltipTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
      clearTimeout(hideTooltipTimer);
    };
  }, []);

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${companyInfo.whatsappNumber}?text=Hi, I'm interested in your food consulting services.`, '_blank');
  };

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50">
          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full right-0 mb-4 bg-white rounded-lg shadow-xl p-4 w-64 animate-in slide-in-from-bottom-2">
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-sm text-gray-700 pr-4">
                Have questions? Chat with us on WhatsApp!
              </p>
              <div className="absolute bottom-0 right-6 transform translate-y-1/2 rotate-45 w-3 h-3 bg-white"></div>
            </div>
          )}

          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            className="group relative bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-4 shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-110"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-7 h-7" />
            
            {/* Pulse Animation */}
            <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75"></span>
          </button>
        </div>
      )}
    </>
  );
};

export default WhatsAppButton;
