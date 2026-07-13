import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { ActivePage, Service } from '../types';
import LucideIcon from './LucideIcon';

interface ServicesViewProps {
  onOpenConsultation: () => void;
}

export default function ServicesView({ onOpenConsultation }: ServicesViewProps) {
  const [selectedService, setSelectedService] = useState<Service>(SERVICES_DATA[0]);

  // Handle service navigation selector click
  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    // Smooth scroll to deep dive panel for mobile/smaller screens
    const element = document.getElementById('services-deep-dive');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="services-view" className="w-full pt-24 bg-charcoal-900 text-charcoal-100">
      
      {/* 1. Page Header */}
      <section id="services-header" className="relative py-20 bg-charcoal-950 overflow-hidden border-b border-charcoal-850">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,144,71,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-4">
          <span className="font-space text-xs tracking-[0.35em] text-gold-500 uppercase block font-semibold">
            Bespoke Architecture & Decor
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-bold leading-none tracking-tight">
            Our Architectural Services
          </h1>
          <p className="font-sans text-sm md:text-lg text-charcoal-300 max-w-3xl leading-relaxed">
            We operate as an integrated design-and-build studio. Explore our 9 specialized disciplines engineered to satisfy your residential or commercial requirements.
          </p>
        </div>
      </section>

      {/* 2. Services Overview Grid */}
      <section id="services-grid-overview" className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              Disciplines
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold">
              Nine Facets of Design Integrity
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mx-auto" />
            <p className="font-sans text-xs md:text-sm text-charcoal-400 leading-relaxed">
              Click on any card to view detailed specifications, real-life material compositions, and complete engineering features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, idx) => {
              const isSelected = selectedService.id === service.id;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.6 }}
                  onClick={() => handleServiceSelect(service)}
                  className={`bg-charcoal-850 p-8 border cursor-pointer relative group transition-all duration-300 ${
                    isSelected 
                      ? 'border-gold-500 shadow-xl' 
                      : 'border-charcoal-800 hover:border-gold-500/30 hover:bg-charcoal-850/80 shadow-md'
                  }`}
                >
                  {/* Dynamic Corner Highlighter */}
                  <div className={`absolute top-0 right-0 w-3 h-3 border-t border-r transition-all duration-300 ${
                    isSelected ? 'border-gold-500' : 'border-transparent group-hover:border-gold-500/50'
                  }`} />
                  
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-gold-500/5 border border-gold-500/20 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-charcoal-900 transition-colors duration-300">
                      <LucideIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg text-white font-semibold group-hover:text-gold-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="font-sans text-xs text-charcoal-300 leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center space-x-1.5 text-[11px] font-mono tracking-widest uppercase text-gold-500">
                      <span>Specifications Sheet</span>
                      <LucideIcon name="ArrowRight" className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Deep Dive Specification Sheet Panel */}
      <section id="services-deep-dive" className="py-24 bg-charcoal-950 border-t border-charcoal-850 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedService.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"
            >
              
              {/* Image & Gallery Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="border border-gold-500/20 p-2 relative">
                  <span className="absolute top-6 left-6 bg-charcoal-950/80 backdrop-blur-md text-gold-400 text-[9px] tracking-widest uppercase px-4 py-2 border border-gold-500/20 font-semibold font-mono">
                    Specifications Sheet
                  </span>
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-80 sm:h-[400px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Sub Image Gallery */}
                <div className="grid grid-cols-3 gap-4">
                  {selectedService.galleryImages.map((img, index) => (
                    <div key={index} className="h-20 sm:h-24 overflow-hidden border border-charcoal-800">
                      <img
                        src={img}
                        alt={`${selectedService.title} details`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Specification Details Column */}
              <div className="lg:col-span-7 space-y-8 text-left">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <LucideIcon name={selectedService.iconName} className="text-gold-500 w-5 h-5" />
                    <span className="font-space text-xs tracking-widest uppercase text-gold-500 font-bold">
                      Specification Sheet
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold leading-none">
                    {selectedService.title}
                  </h2>
                  <div className="w-16 h-[2px] bg-gold-500" />
                </div>

                <p className="font-sans text-sm md:text-base text-charcoal-300 leading-relaxed">
                  {selectedService.detailedDescription}
                </p>

                {/* Features list */}
                <div className="space-y-4">
                  <h4 className="font-serif text-white text-base font-semibold tracking-wide">
                    What we incorporate by default:
                  </h4>
                  <ul className="grid grid-cols-1 gap-3 text-xs md:text-sm text-charcoal-300 font-sans">
                    {selectedService.features.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-3 bg-charcoal-900 border border-charcoal-850 p-4 rounded-none">
                        <div className="w-5 h-5 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                          <LucideIcon name="Check" className="w-3.5 h-3.5" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button
                    id="service-cta-consult"
                    onClick={onOpenConsultation}
                    className="bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold px-8 py-4 tracking-widest uppercase text-xs transition-colors cursor-pointer"
                  >
                    Discuss {selectedService.title}
                  </button>
                  <a
                    href="tel:+919876543210"
                    className="border border-charcoal-800 hover:border-white text-white text-center px-8 py-4 tracking-widest uppercase text-xs transition-colors flex items-center justify-center space-x-2"
                  >
                    <LucideIcon name="Phone" className="w-3.5 h-3.5 text-gold-500" />
                    <span>Call Studio Helpline</span>
                  </a>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 4. Luxury Partner / Materials Integrity Statement */}
      <section id="materials-pledge" className="py-24 bg-charcoal-900 border-t border-charcoal-850">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="border border-gold-500/20 p-2 relative">
              <img
                src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80"
                alt="Selected wood veneer lot"
                className="w-full h-80 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              Quality Assurance Coordinates
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-tight">
              A Strict Code of Material Honesty
            </h2>
            <div className="w-16 h-[2px] bg-gold-500" />
            <p className="font-sans text-xs md:text-sm text-charcoal-300 leading-relaxed">
              We stand against structural compromise. By default, every wood cabinet frame manufactured inside our Jubilee Hills workshop utilizes ISI certified <strong>BWP (Boiling Water Proof) grade Marine plywood</strong>. This guarantees complete resistance against subterranean termites, dampness, and heat expansion.
            </p>
            <p className="font-sans text-xs text-charcoal-400 leading-relaxed">
              We coordinate with leading luxury material brands. All modular kitchen drawer runners, pull-out tall pantries, and glass dresser hinges are sourced directly from Austrian manufacturer <strong>Blum</strong> or German engineering specialist <strong>Hafele</strong>. Each project is accompanied by certificate sheets with custom barcode validation, ensuring absolute genuineness.
            </p>
            
            {/* Material brand logos representation */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-charcoal-800">
              <div className="text-center p-3 border border-charcoal-800">
                <p className="font-serif text-white text-xs font-bold uppercase tracking-wider">Blum</p>
                <p className="text-[9px] font-mono text-charcoal-500 mt-1">Austrian Hardware</p>
              </div>
              <div className="text-center p-3 border border-charcoal-800">
                <p className="font-serif text-white text-xs font-bold uppercase tracking-wider">Hafele</p>
                <p className="text-[9px] font-mono text-charcoal-500 mt-1">German Hardware</p>
              </div>
              <div className="text-center p-3 border border-charcoal-800">
                <p className="font-serif text-white text-xs font-bold uppercase tracking-wider">Century</p>
                <p className="text-[9px] font-mono text-charcoal-500 mt-1">BWP Marine Plywood</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
