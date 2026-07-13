import { ActivePage } from '../types';
import LucideIcon from './LucideIcon';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  onOpenConsultation: () => void;
}

export default function Footer({ setActivePage, onOpenConsultation }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    { label: 'Residential Interiors', id: 'services' as ActivePage },
    { label: 'Commercial Interiors', id: 'services' as ActivePage },
    { label: 'Modular Kitchens', id: 'services' as ActivePage },
    { label: 'Living Rooms & Lounges', id: 'services' as ActivePage },
    { label: 'Lighting Design', id: 'services' as ActivePage },
    { label: 'Complete Renovation', id: 'services' as ActivePage }
  ];

  return (
    <footer id="footer-main" className="bg-charcoal-950 border-t border-charcoal-800 relative overflow-hidden text-charcoal-300">
      {/* Absolute background visual accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Column */}
        <div id="footer-brand-col" className="space-y-4">
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-[0.2em] text-white">
              MAALAVIKA NIRMAAN
            </span>
            <span className="font-space text-[8px] tracking-[0.35em] text-gold-500 uppercase mt-1 font-semibold">
              LUXURY ARCHITECTURE & DESIGN
            </span>
          </div>
          <p className="text-xs text-charcoal-400 leading-relaxed font-sans pt-2">
            An award-winning interior architecture studio, transforming custom spaces across premium locations with bespoke designs, premium materials, and flawless in-house carpentry.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            {['Instagram', 'Pinterest', 'LinkedIn', 'Facebook'].map((social) => (
              <a
                key={social}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-full border border-charcoal-800 hover:border-gold-500 flex items-center justify-center text-charcoal-400 hover:text-gold-500 transition-all duration-300 text-xs"
                title={`Follow us on ${social}`}
              >
                <span className="font-mono text-[9px] uppercase font-bold">{social.substring(0, 2)}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div id="footer-links-col" className="space-y-4">
          <h4 className="font-serif text-base text-white tracking-wider border-b border-charcoal-800 pb-2">
            The Studio
          </h4>
          <ul className="space-y-2.5 text-xs uppercase tracking-widest font-medium">
            {[
              { label: 'Home', id: 'home' as ActivePage },
              { label: 'About Us', id: 'about' as ActivePage },
              { label: 'Design Services', id: 'services' as ActivePage },
              { label: 'Our Portfolio', id: 'portfolio' as ActivePage },
              { label: 'Contact coordinates', id: 'contact' as ActivePage }
            ].map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleLinkClick(link.id)}
                  className="hover:text-gold-400 transition-colors duration-300 text-left focus:outline-none cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div id="footer-services-col" className="space-y-4">
          <h4 className="font-serif text-base text-white tracking-wider border-b border-charcoal-800 pb-2">
            Key Services
          </h4>
          <ul className="space-y-2.5 text-xs text-charcoal-400 font-sans">
            {services.map((svc, i) => (
              <li key={i}>
                <button
                  onClick={() => handleLinkClick(svc.id)}
                  className="hover:text-gold-400 transition-colors duration-300 text-left focus:outline-none cursor-pointer"
                >
                  {svc.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Coordinates Column */}
        <div id="footer-contact-col" className="space-y-4">
          <h4 className="font-serif text-base text-white tracking-wider border-b border-charcoal-800 pb-2">
            Studio Coordinates
          </h4>
          <ul className="space-y-3.5 text-xs text-charcoal-400 font-sans">
            <li className="flex items-start space-x-2.5">
              <LucideIcon name="MapPin" className="text-gold-500 w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Road No. 36, Jubilee Hills,<br />
                Opp. Metro Pillar 1630,<br />
                Hyderabad, Telangana - 500033
              </span>
            </li>
            <li className="flex items-center space-x-2.5">
              <LucideIcon name="Phone" className="text-gold-500 w-4 h-4 shrink-0" />
              <a href="tel:+919876543210" className="hover:text-gold-400 transition-colors">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center space-x-2.5">
              <LucideIcon name="Mail" className="text-gold-500 w-4 h-4 shrink-0" />
              <a href="mailto:studio@maalavikanirmaan.com" className="hover:text-gold-400 transition-colors">
                studio@maalavikanirmaan.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Strip */}
      <div id="footer-copyright-strip" className="border-t border-charcoal-900 bg-charcoal-950/80 py-6 text-center text-xs text-charcoal-500 font-sans px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {currentYear} Maalavika Nirmaan Studio. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold-400 transition-colors">Terms of Service</a>
            <button onClick={onOpenConsultation} className="text-gold-500 hover:text-gold-400 transition-colors font-semibold uppercase tracking-wider text-[10px]">
              Request Design Call
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
