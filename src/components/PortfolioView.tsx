import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_PROJECTS } from '../data';
import { Project } from '../types';
import LucideIcon from './LucideIcon';

interface PortfolioViewProps {
  onOpenConsultation: () => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
}

export default function PortfolioView({ onOpenConsultation, selectedProject, setSelectedProject }: PortfolioViewProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Villas & Penthouses' },
    { id: 'commercial', label: 'Commercial Offices' },
    { id: 'modular-kitchen', label: 'Modular Kitchens' },
    { id: 'bedroom', label: 'Bedrooms' },
    { id: 'living-room', label: 'Living Rooms' }
  ];

  // Filter projects dynamically
  const filteredProjects = activeFilter === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(project => project.category === activeFilter);

  return (
    <div id="portfolio-view" className="w-full pt-24 bg-charcoal-900 text-charcoal-100">
      
      {/* 1. Page Header */}
      <section id="portfolio-header" className="relative py-20 bg-charcoal-950 overflow-hidden border-b border-charcoal-850">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,144,71,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-4">
          <span className="font-space text-xs tracking-[0.35em] text-gold-500 uppercase block font-semibold">
            Architectural Portfolio
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-bold leading-none tracking-tight">
            Our Completed Masterpieces
          </h1>
          <p className="font-sans text-sm md:text-lg text-charcoal-300 max-w-3xl leading-relaxed">
            Every home, office, and kitchen we handover represents a unique material identity. Explore our selected residential, commercial, and modular cabinetry layouts.
          </p>
        </div>
      </section>

      {/* 2. Project Filter Rail */}
      <section id="portfolio-gallery" className="py-16 bg-charcoal-900 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          
          {/* Scrollable Filter container for mobile */}
          <div className="flex overflow-x-auto pb-4 border-b border-charcoal-800 scrollbar-none justify-start md:justify-center">
            <div className="flex space-x-2 md:space-x-4 shrink-0">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    id={`filter-tab-${filter.id}`}
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-5 py-3 text-xs uppercase tracking-widest font-semibold transition-all duration-300 whitespace-nowrap focus:outline-none cursor-pointer rounded-none border ${
                      isActive 
                        ? 'bg-gold-500 text-charcoal-900 border-gold-500' 
                        : 'bg-transparent text-charcoal-300 border-transparent hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid Layout of Filtered Projects */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  id={`portfolio-card-${project.id}`}
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-charcoal-850 border border-charcoal-850 hover:border-gold-500/30 overflow-hidden relative shadow-lg cursor-pointer transition-all duration-500"
                >
                  {/* Aspect Ratio Box */}
                  <div className="h-72 overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category Overlay */}
                    <span className="absolute top-4 left-4 bg-charcoal-900/80 backdrop-blur-md text-gold-400 text-[10px] tracking-widest uppercase px-3 py-1.5 border border-gold-500/20 font-bold">
                      {project.categoryLabel}
                    </span>
                  </div>

                  {/* Project Specifications */}
                  <div className="p-6 space-y-3">
                    <div className="flex justify-between items-center text-xs text-charcoal-400 font-mono">
                      <span className="flex items-center space-x-1">
                        <LucideIcon name="MapPin" className="w-3.5 h-3.5 text-gold-500" />
                        <span>{project.location}</span>
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-serif text-xl text-white font-bold group-hover:text-gold-400 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-xs text-charcoal-300 leading-relaxed font-sans line-clamp-2">
                      {project.description}
                    </p>

                    <div className="pt-4 flex justify-between items-center border-t border-charcoal-800 text-[10px] font-mono tracking-widest uppercase text-gold-500 mt-4">
                      <span>{project.size}</span>
                      <span className="group-hover:text-white transition-colors flex items-center space-x-1">
                        <span>See Specifications</span>
                        <LucideIcon name="ArrowUpRight" className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* 3. Deep-Dive Detailed Project Specifications Modal (Shared) */}
      <AnimatePresence>
        {selectedProject && (
          <div id="project-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              id="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-charcoal-950/85 backdrop-blur-md"
            />

            {/* Modal Body Card */}
            <motion.div
              id="project-modal-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="relative w-full max-w-4xl bg-charcoal-800 border border-gold-500/20 shadow-2xl z-10 overflow-hidden"
            >
              {/* Top Banner details */}
              <div className="p-6 md:p-8 border-b border-charcoal-700/60 flex justify-between items-center bg-charcoal-950/40">
                <div>
                  <span className="font-space text-[10px] tracking-[0.3em] text-gold-500 uppercase font-bold">
                    Completed Project Specs
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-bold mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  id="project-modal-close"
                  onClick={() => setSelectedProject(null)}
                  className="text-charcoal-400 hover:text-white p-2 focus:outline-none transition-colors cursor-pointer"
                  aria-label="Close Project Specifications"
                >
                  <LucideIcon name="X" className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable specs */}
              <div className="p-6 md:p-10 max-h-[75vh] overflow-y-auto space-y-8">
                {/* Image Showcase Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Primary Main Image */}
                  <div className="md:col-span-8 border border-charcoal-700/60 p-1.5 h-64 sm:h-[350px]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Sidebar Meta Attributes */}
                  <div className="md:col-span-4 bg-charcoal-900 border border-charcoal-800 p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <p className="text-xs uppercase tracking-widest text-gold-500 font-mono font-bold">Project Details</p>
                      
                      <div className="space-y-3.5 text-xs text-charcoal-300 font-sans">
                        <div className="flex justify-between py-1 border-b border-charcoal-800">
                          <span className="text-charcoal-400 uppercase tracking-wider font-medium">Category</span>
                          <span className="text-white font-semibold">{selectedProject.categoryLabel}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-charcoal-800">
                          <span className="text-charcoal-400 uppercase tracking-wider font-medium">Location</span>
                          <span className="text-white font-semibold">{selectedProject.location}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-charcoal-800">
                          <span className="text-charcoal-400 uppercase tracking-wider font-medium">Built Area</span>
                          <span className="text-white font-semibold">{selectedProject.size}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-charcoal-800">
                          <span className="text-charcoal-400 uppercase tracking-wider font-medium">Client</span>
                          <span className="text-white font-semibold">{selectedProject.client}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-charcoal-800">
                          <span className="text-charcoal-400 uppercase tracking-wider font-medium">Completed</span>
                          <span className="text-white font-semibold">{selectedProject.year}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      id="modal-specs-inquire"
                      onClick={() => {
                        setSelectedProject(null);
                        onOpenConsultation();
                      }}
                      className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold py-3.5 tracking-widest uppercase text-xs transition-colors cursor-pointer text-center"
                    >
                      Inquire About This Style
                    </button>
                  </div>
                </div>

                {/* Sub-gallery images */}
                {selectedProject.galleryImages && selectedProject.galleryImages.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-space text-xs tracking-widest uppercase text-charcoal-400 font-semibold">Additional Angles</h4>
                    <div className="grid grid-cols-3 gap-4">
                      {selectedProject.galleryImages.map((img, i) => (
                        <div key={i} className="h-24 sm:h-32 border border-charcoal-700/60 p-1 bg-charcoal-900">
                          <img
                            src={img}
                            alt={`${selectedProject.title} view ${i + 1}`}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Project narratives */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-charcoal-700/60">
                  <div className="md:col-span-7 space-y-3">
                    <h4 className="font-serif text-white text-lg font-bold">Concept & Narrative</h4>
                    <p className="text-xs md:text-sm text-charcoal-300 leading-relaxed font-sans">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="md:col-span-5 space-y-3">
                    <h4 className="font-serif text-white text-lg font-bold">Engineering Highlights</h4>
                    <ul className="text-xs text-charcoal-300 space-y-2 font-sans list-none pl-0">
                      {selectedProject.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5">
                          <LucideIcon name="Check" className="text-gold-500 w-4 h-4 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
