import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_SLIDES, STATS_DATA, SERVICES_DATA, PORTFOLIO_PROJECTS, TESTIMONIALS_DATA, WHY_CHOOSE_US_DATA, FAQ_DATA } from '../data';
import { ActivePage, Project } from '../types';
import LucideIcon from './LucideIcon';

interface HomeViewProps {
  setActivePage: (page: ActivePage) => void;
  onOpenConsultation: () => void;
  setSelectedProject: (project: Project) => void;
}

export default function HomeView({ setActivePage, onOpenConsultation, setSelectedProject }: HomeViewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-slide hero background
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  const handleHeroCtaClick = (index: number) => {
    if (index === 0) {
      setActivePage('portfolio');
    } else if (index === 1) {
      setActivePage('services');
    } else {
      onOpenConsultation();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFaq = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  // Staggered motion container properties
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div id="home-view" className="w-full">
      {/* 1. Immersive Hero Slider Section */}
      <section id="hero-slider" className="relative h-screen w-full overflow-hidden bg-charcoal-950 flex items-center">
        {/* Carousel Backgrounds */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-charcoal-950/75" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full z-10 pt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl space-y-6"
            >
              <span className="font-space text-xs md:text-sm tracking-[0.35em] text-gold-500 uppercase block font-semibold">
                {HERO_SLIDES[currentSlide].subtitle}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white font-bold tracking-tight leading-[1.1] text-glow">
                {HERO_SLIDES[currentSlide].title}
              </h1>
              <p className="font-sans text-sm md:text-lg text-charcoal-300 leading-relaxed max-w-2xl">
                {HERO_SLIDES[currentSlide].description}
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  id={`hero-cta-primary-${currentSlide}`}
                  onClick={() => handleHeroCtaClick(currentSlide)}
                  className="bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold px-8 py-4 tracking-widest uppercase text-xs transition-all duration-300 flex items-center justify-center space-x-2 rounded-none cursor-pointer shadow-xl border border-transparent"
                >
                  <span>{HERO_SLIDES[currentSlide].cta}</span>
                  <LucideIcon name="ArrowRight" className="w-3.5 h-3.5" />
                </button>
                <button
                  id={`hero-cta-secondary-${currentSlide}`}
                  onClick={onOpenConsultation}
                  className="border border-white/30 hover:border-gold-500 bg-transparent hover:bg-gold-500/5 text-white px-8 py-4 tracking-widest uppercase text-xs transition-all duration-300 flex items-center justify-center rounded-none cursor-pointer"
                >
                  Book Private Call
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 right-6 md:right-12 z-20 flex items-center space-x-3">
          {HERO_SLIDES.map((_, index) => (
            <button
              id={`hero-slide-indicator-${index}`}
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-[3px] transition-all duration-500 cursor-pointer focus:outline-none ${
                currentSlide === index ? 'w-12 bg-gold-500' : 'w-6 bg-white/20 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Infinite Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center space-y-2 opacity-50">
          <span className="font-space text-[10px] tracking-widest uppercase text-white/60">Scroll to Explore</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-1 h-3 rounded-full bg-gold-500"
          />
        </div>
      </section>

      {/* 2. Brand Pitch / Interactive Pitch Grid */}
      <section id="brand-pitch" className="py-24 bg-charcoal-900 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
                Boutique Interior Architecture
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold leading-tight">
                Engineering Sophistication,<br />Designing Warmth
              </h2>
            </div>
            <div className="w-16 h-[2px] bg-gold-500" />
            <p className="font-sans text-sm md:text-base text-charcoal-300 leading-relaxed">
              At <strong className="text-white">Maalavika Nirmaan</strong>, we hold a simple conviction: luxury is not about extravagance; it is about bespoke accuracy, spatial harmony, and high-fidelity execution. We design functional environments that tell our clients’ personal histories using custom materials, elegant shadow-groove ceiling alignments, and curated color palettes.
            </p>
            <p className="font-sans text-sm text-charcoal-400 leading-relaxed">
              Based in Jubilee Hills, Hyderabad, our fully integrated turnkey firm bridges the divide between conceptual render files and physical reality. Since we house our private, highly automated modular cabinetry and wood fabrication workshop, we execute custom wardrobes and European kitchens with flawless consistency.
            </p>
            <div className="pt-4 flex flex-wrap gap-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500">
                  <LucideIcon name="ShieldCheck" className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-white text-sm font-semibold">Premium Materials</h4>
                  <p className="text-xs text-charcoal-400">Blum, Saint-Gobain & Century BWP</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500">
                  <LucideIcon name="Award" className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-white text-sm font-semibold">Turnkey Service</h4>
                  <p className="text-xs text-charcoal-400">From 3D plans to absolute hand-over</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Grid Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 relative"
          >
            <div className="border border-gold-500/20 p-2 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-gold-500" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-gold-500" />
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                alt="Maalavika Nirmaan design concept"
                className="w-full h-[450px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Animated Statistics Section */}
      <section id="statistics-panel" className="py-20 bg-charcoal-950 border-y border-charcoal-800 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {STATS_DATA.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="text-center space-y-2 relative"
              >
                {idx > 0 && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-charcoal-800 hidden lg:block" />
                )}
                <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold gold-gradient-text tracking-tight block">
                  {stat.value}
                </span>
                <h4 className="font-space text-xs md:text-sm tracking-widest text-white uppercase font-semibold">
                  {stat.label}
                </h4>
                <p className="font-sans text-xs text-charcoal-400 leading-relaxed max-w-[220px] mx-auto">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Curated Portfolio Previews Section */}
      <section id="curated-portfolio" className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
                Featured Space Architectures
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold leading-tight">
                Our Curated Masterpieces
              </h2>
            </div>
            <button
              id="curated-portfolio-view-all-btn"
              onClick={() => {
                setActivePage('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center space-x-2 text-gold-500 hover:text-white transition-colors duration-300 tracking-wider text-xs uppercase font-semibold focus:outline-none cursor-pointer"
            >
              <span>Explore Full Portfolio</span>
              <LucideIcon name="ArrowRight" className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-charcoal-800 border border-charcoal-800 hover:border-gold-500/30 overflow-hidden relative shadow-lg transition-all duration-500"
              >
                {/* Project Image */}
                <div className="h-72 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-charcoal-900/80 backdrop-blur-md text-gold-400 text-[10px] tracking-widest uppercase px-3 py-1.5 border border-gold-500/20">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Project Meta */}
                <div className="p-6 space-y-2 relative">
                  <span className="text-xs text-charcoal-400 font-mono flex items-center space-x-1">
                    <LucideIcon name="MapPin" className="w-3.5 h-3.5 text-gold-500" />
                    <span>{project.location}</span>
                  </span>
                  <h3 className="font-serif text-xl text-white font-bold group-hover:text-gold-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-charcoal-300 font-sans line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="pt-4 flex justify-between items-center text-[10px] font-mono tracking-widest uppercase text-gold-500 border-t border-charcoal-700/60 mt-4">
                    <span>{project.size}</span>
                    <span className="group-hover:text-white transition-colors flex items-center space-x-1">
                      <span>View Specifications</span>
                      <LucideIcon name="ArrowUpRight" className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Why Choose Us Bento Grid */}
      <section id="why-choose-us" className="py-24 bg-charcoal-950 border-t border-charcoal-800 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              The Maalavika Pledge
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold tracking-tight">
              Why Discerning Clients Choose Us
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mx-auto" />
            <p className="font-sans text-sm text-charcoal-400 leading-relaxed">
              We eliminate typical contractor hazards through strict technical guidelines, written agreements, and in-house control processes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_CHOOSE_US_DATA.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="bg-charcoal-900 border border-charcoal-800/80 p-8 flex flex-col md:flex-row items-start gap-6 relative group hover:border-gold-500/20 transition-all duration-300"
              >
                {/* Gold Highlight on Hover */}
                <div className="absolute top-0 left-0 w-1 h-0 bg-gold-500 group-hover:h-full transition-all duration-500" />

                <div className="w-14 h-14 bg-gold-500/5 border border-gold-500/20 flex items-center justify-center text-gold-500 shrink-0">
                  <LucideIcon name={item.iconName} className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-white font-semibold">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-charcoal-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Customer Testimonials Section */}
      <section id="testimonials" className="py-24 bg-charcoal-900 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-4 space-y-6">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              Client Chronicles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-tight">
              Testimonials from Our Luxury Clientele
            </h2>
            <div className="w-16 h-[2px] bg-gold-500" />
            <p className="font-sans text-sm text-charcoal-400 leading-relaxed">
              Our absolute benchmark is customer referral. Read how we collaborated with home and corporate space owners to complete their masterpieces.
            </p>
            
            {/* Slider Dots */}
            <div className="flex items-center space-x-2 pt-2">
              {TESTIMONIALS_DATA.map((_, index) => (
                <button
                  id={`testimonial-indicator-${index}`}
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === index ? 'w-8 bg-gold-500' : 'w-2 bg-charcoal-700 hover:bg-charcoal-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-charcoal-800 border border-charcoal-700/50 p-8 md:p-12 relative shadow-2xl"
              >
                {/* Quote decoration */}
                <span className="absolute top-6 right-8 font-serif text-7xl text-gold-500/10 pointer-events-none select-none">
                  “
                </span>

                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(TESTIMONIALS_DATA[activeTestimonial].rating)].map((_, i) => (
                      <span key={i}>
                        <LucideIcon name="Star" className="w-4 h-4 fill-current text-gold-500" />
                      </span>
                    ))}
                  </div>

                  <p className="font-serif text-lg md:text-xl text-white italic leading-relaxed font-light">
                    "{TESTIMONIALS_DATA[activeTestimonial].quote}"
                  </p>

                  <div className="border-t border-charcoal-700 pt-6 flex items-center space-x-4">
                    <img
                      src={TESTIMONIALS_DATA[activeTestimonial].image}
                      alt={TESTIMONIALS_DATA[activeTestimonial].name}
                      className="w-12 h-12 rounded-full object-cover border border-gold-500/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif text-white font-bold text-sm">
                        {TESTIMONIALS_DATA[activeTestimonial].name}
                      </h4>
                      <p className="text-xs text-gold-500">
                        {TESTIMONIALS_DATA[activeTestimonial].role}
                      </p>
                      <p className="text-[10px] text-charcoal-400 font-mono uppercase tracking-wider mt-0.5">
                        Project: {TESTIMONIALS_DATA[activeTestimonial].projectType}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 7. FAQs Accordion Section */}
      <section id="faqs" className="py-24 bg-charcoal-950 border-t border-charcoal-800">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              Answering Coordinates
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-tight">
              Frequently Queried Questions
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mx-auto" />
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq) => {
              const isOpen = expandedFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-charcoal-800 bg-charcoal-900/40 hover:bg-charcoal-900/75 transition-colors"
                >
                  <button
                    id={`faq-toggle-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left py-5 px-6 flex justify-between items-center text-white focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif text-base font-semibold pr-4">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-gold-500"
                    >
                      <LucideIcon name="ChevronDown" className="w-5 h-5" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-xs md:text-sm text-charcoal-300 leading-relaxed font-sans border-t border-charcoal-800/40 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. Luxury Call-To-Action (CTA) Banner */}
      <section id="cta-consultation-banner" className="py-24 bg-charcoal-900 relative">
        {/* Background Visual Graphic */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,144,71,0.08),transparent_70%)] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10 space-y-8">
          <div className="space-y-3">
            <span className="font-space text-xs tracking-[0.35em] text-gold-500 uppercase block font-semibold">
              Architectural Design Call
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-white font-bold leading-tight tracking-tight">
              Ready to Formulate Your Masterpiece?
            </h2>
            <p className="font-sans text-sm md:text-base text-charcoal-300 max-w-2xl mx-auto leading-relaxed">
              Book a bespoke design session with Principal Architect Maalavika Reddy. We will review your layouts, analyze light entry vectors, and formulate a customized design roadmap.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              id="cta-book-session"
              onClick={onOpenConsultation}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold px-10 py-4.5 tracking-widest uppercase text-xs transition-colors duration-300 shadow-xl rounded-none cursor-pointer"
            >
              Request Studio Invitation
            </button>
            <button
              id="cta-contact-us"
              onClick={() => {
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto border border-white/30 hover:border-gold-500 text-white hover:bg-gold-500/5 px-10 py-4.5 tracking-widest uppercase text-xs transition-colors duration-300 rounded-none cursor-pointer"
            >
              Contact Coordinates
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-6 text-[11px] font-mono tracking-widest text-charcoal-400 uppercase">
            <span className="flex items-center space-x-1.5">
              <LucideIcon name="Check" className="text-gold-500 w-3.5 h-3.5" />
              <span>Complimentary First Consultation</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <LucideIcon name="Check" className="text-gold-500 w-3.5 h-3.5" />
              <span>Realistic Photorealistic Renderings</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <LucideIcon name="Check" className="text-gold-500 w-3.5 h-3.5" />
              <span>No Cost Escalatons Guaranteed</span>
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
