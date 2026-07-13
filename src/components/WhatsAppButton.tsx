import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a helpful tooltip after 5 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = '919876543210'; // Professional sample number
    const message = encodeURIComponent('Hello Maalavika Nirmaan Studio, I would like to schedule a consultation for my premium interior design project.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="whatsapp-floating-container" className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Tooltip */}
      {showTooltip && (
        <motion.button
          id="whatsapp-tooltip-btn"
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          onClick={handleWhatsAppClick}
          className="bg-charcoal-800 text-white text-xs px-4 py-2.5 mb-2 rounded-none border border-gold-500/30 shadow-2xl flex items-center space-x-2 tracking-wider uppercase font-medium focus:outline-none cursor-pointer hover:border-gold-500 transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Chat with Principal Architect</span>
          <button 
            id="whatsapp-tooltip-close"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }} 
            className="text-charcoal-400 hover:text-white ml-1 font-bold font-mono focus:outline-none"
          >
            ×
          </button>
        </motion.button>
      )}

      {/* Main Floating Button */}
      <motion.button
        id="whatsapp-main-btn"
        onClick={handleWhatsAppClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl relative cursor-pointer group focus:outline-none"
        aria-label="Contact via WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-600/30 animate-ping group-hover:animate-none" />
        
        {/* Customized inline SVG for luxury styling of WhatsApp logo */}
        <svg 
          className="w-7 h-7 fill-current" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.66.986 3.288 1.487 4.912 1.488 5.405 0 9.802-4.394 9.805-9.795.002-2.618-1.012-5.074-2.859-6.924C16.658 2.072 14.21 1.054 11.6 1.054c-5.41 0-9.807 4.393-9.81 9.795-.001 1.745.483 3.447 1.402 4.969l-.997 3.642 3.734-.979a9.713 9.713 0 0 0 4.12.981zm10.513-7.25c-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.568-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
        </svg>
      </motion.button>
    </div>
  );
}
