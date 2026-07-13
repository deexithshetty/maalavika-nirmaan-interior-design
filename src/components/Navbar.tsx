import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActivePage } from '../types';
import LucideIcon from './LucideIcon';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ activePage, setActivePage, onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: ActivePage; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavLinkClick = (pageId: ActivePage) => {
    setActivePage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        id="navbar-container"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-charcoal-900/95 backdrop-blur-md py-4 border-b border-charcoal-800 shadow-lg' 
            : 'bg-gradient-to-b from-charcoal-900/80 to-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <button 
            id="navbar-logo-btn"
            onClick={() => handleNavLinkClick('home')} 
            className="flex flex-col text-left group cursor-pointer focus:outline-none"
          >
            <span className="font-serif text-lg md:text-2xl font-bold tracking-[0.25em] text-white group-hover:text-gold-400 transition-colors duration-300">
              MAALAVIKA NIRMAAN
            </span>
            <span className="font-space text-[9px] tracking-[0.4em] text-gold-500 uppercase mt-0.5 font-medium">
              LUXURY ARCHITECTURE & DESIGN
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div id="navbar-links-desktop" className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  id={`nav-link-${link.id}`}
                  key={link.id}
                  onClick={() => handleNavLinkClick(link.id)}
                  className="relative py-2 text-sm tracking-[0.15em] uppercase font-medium focus:outline-none cursor-pointer"
                >
                  <span className={`transition-colors duration-300 ${
                    isActive ? 'text-gold-400' : 'text-charcoal-300 hover:text-white'
                  }`}>
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-500"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Consultation CTA & Mobile Hamburger */}
          <div id="navbar-cta-container" className="flex items-center space-x-4">
            <button
              id="navbar-cta-btn"
              onClick={onOpenConsultation}
              className="hidden sm:flex items-center space-x-2 border border-gold-500/40 hover:border-gold-500 bg-gold-500/5 hover:bg-gold-500 text-white hover:text-charcoal-900 px-5 py-2.5 rounded-none text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-500 shadow-md hover:border-gold-glow cursor-pointer"
            >
              <span>Book Consultation</span>
              <LucideIcon name="ArrowUpRight" className="w-3 h-3" />
            </button>

            {/* Mobile Menu Button */}
            <button
              id="navbar-mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white hover:text-gold-400 p-2 focus:outline-none transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              <LucideIcon name={isMobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-charcoal-900 z-40 flex flex-col justify-between pt-28 pb-12 px-8 lg:hidden"
          >
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,144,71,0.06),transparent_60%)] pointer-events-none" />
            
            <div className="flex flex-col space-y-6 my-auto">
              {navLinks.map((link, index) => {
                const isActive = activePage === link.id;
                return (
                  <motion.div
                    key={link.id}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                  >
                    <button
                      id={`mobile-nav-link-${link.id}`}
                      onClick={() => handleNavLinkClick(link.id)}
                      className="text-left py-2 font-serif text-3xl font-light tracking-widest block focus:outline-none cursor-pointer"
                    >
                      <span className={isActive ? 'text-gold-400 font-normal pl-3 border-l-2 border-gold-500' : 'text-white hover:text-gold-200 transition-colors'}>
                        {link.label}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Actions of Mobile Menu */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="border-t border-charcoal-800 pt-8 flex flex-col space-y-6"
            >
              <button
                id="mobile-menu-cta-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full text-center border border-gold-500 bg-gold-500/10 text-white hover:bg-gold-500 hover:text-charcoal-900 py-4 uppercase text-xs tracking-widest font-semibold transition-all cursor-pointer"
              >
                Book Custom Consultation
              </button>

              <div className="flex justify-between items-center text-xs text-charcoal-400 font-mono">
                <div className="flex items-center space-x-2">
                  <LucideIcon name="Phone" className="text-gold-500 w-3 h-3" />
                  <span>+91 98765 43210</span>
                </div>
                <div>studio@maalavikanirmaan.com</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
