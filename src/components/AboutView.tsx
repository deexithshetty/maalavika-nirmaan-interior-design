import { motion } from 'motion/react';
import { PROCESS_TIMELINE_DATA, TEAM_MEMBERS } from '../data';
import LucideIcon from './LucideIcon';

interface AboutViewProps {
  onOpenConsultation: () => void;
}

export default function AboutView({ onOpenConsultation }: AboutViewProps) {
  return (
    <div id="about-view" className="w-full pt-24 bg-charcoal-900 text-charcoal-100">
      
      {/* 1. Page Header */}
      <section id="about-header" className="relative py-20 bg-charcoal-950 overflow-hidden border-b border-charcoal-850">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,144,71,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-4">
          <span className="font-space text-xs tracking-[0.35em] text-gold-500 uppercase block font-semibold">
            The Studio Story
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-bold leading-none tracking-tight">
            About Maalavika Nirmaan
          </h1>
          <p className="font-sans text-sm md:text-lg text-charcoal-300 max-w-3xl leading-relaxed">
            Founded in 2014, we are a collective of architects, interior designers, and fabrication engineers dedicated to constructing spaces of timeless character, material honesty, and bespoke sophistication.
          </p>
        </div>
      </section>

      {/* 2. Philosophy & Story Grid */}
      <section id="about-story" className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-bold">
                A Decade of Legacy
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold leading-tight">
                An Absolute Bridge Between Rendering and Reality
              </h2>
            </div>
            <div className="w-16 h-[2px] bg-gold-500" />
            <p className="font-sans text-sm md:text-base text-charcoal-300 leading-relaxed">
              Before founding Maalavika Nirmaan, our partners recognized a major recurring structural failure in the Indian interior design landscape: a massive disconnect between beautiful 3D digital renderings prepared by architects and the actual low-quality carpentry executed on-site by uncertified contractors.
            </p>
            <p className="font-sans text-sm text-charcoal-400 leading-relaxed">
              We established our integrated firm specifically to resolve this. By marrying state-of-the-art European woodworking CNC machines with high-end architectural design specifications, we ensure that every groove, shadow gap, and marble joint fits with micron-level precision.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-xs">
              <div className="bg-charcoal-850 p-5 border border-charcoal-800">
                <h4 className="font-serif text-gold-400 font-bold mb-1">In-House Production</h4>
                <p className="text-charcoal-300">We manufacture our modular frameworks in our factory to guarantee zero termite or water warping issues.</p>
              </div>
              <div className="bg-charcoal-850 p-5 border border-charcoal-800">
                <h4 className="font-serif text-gold-400 font-bold mb-1">Architectural Supervision</h4>
                <p className="text-charcoal-300">Every site is managed directly by a qualified site engineer alongside regular principal architect checks.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="border border-gold-500/20 p-2">
              <img
                src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80"
                alt="Studio drawing board"
                className="w-full h-[450px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gold-500 text-charcoal-900 p-6 hidden md:block">
              <p className="font-serif text-4xl font-bold leading-none">12+</p>
              <p className="font-space text-[10px] tracking-widest uppercase font-bold mt-1 text-charcoal-800">Years of Experience</p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. The Core Leadership Team */}
      <section id="about-team" className="py-24 bg-charcoal-950 border-y border-charcoal-850">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              The Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold tracking-tight">
              Meet Our Founders
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mx-auto" />
            <p className="font-sans text-sm text-charcoal-400 leading-relaxed">
              The creative visionaries and execution heads driving the precision and aesthetics of Maalavika Nirmaan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                className="bg-charcoal-900 border border-charcoal-850 p-6 flex flex-col sm:flex-row gap-6 relative group hover:border-gold-500/20 transition-all duration-300"
              >
                <div className="w-full sm:w-44 h-56 shrink-0 overflow-hidden border border-charcoal-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-3 flex flex-col justify-center">
                  <div>
                    <h3 className="font-serif text-xl text-white font-bold">{member.name}</h3>
                    <p className="font-space text-xs text-gold-500 uppercase font-medium mt-0.5">{member.role}</p>
                  </div>
                  <p className="font-sans text-xs text-charcoal-300 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex space-x-3 pt-1 text-charcoal-400">
                    <span className="text-[10px] uppercase font-mono tracking-widest font-bold">LN</span>
                    <span className="text-[10px] uppercase font-mono tracking-widest font-bold">IG</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Complete Design Process Timeline */}
      <section id="about-timeline" className="py-24 bg-charcoal-900 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">
              The Path to Perfection
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold tracking-tight">
              Our Turnkey Implementation Loop
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mx-auto" />
            <p className="font-sans text-sm text-charcoal-400 leading-relaxed">
              We govern every project with strict sequential checkpoints. This ensures that timelines are locked, budgets are transparent, and final details precisely match our approved 3D blueprints.
            </p>
          </div>

          {/* Timeline Stack */}
          <div className="relative max-w-4xl mx-auto pl-8 sm:pl-0">
            {/* Center line decoration */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1px] bg-charcoal-800" />

            {PROCESS_TIMELINE_DATA.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-16 relative flex flex-col sm:flex-row items-stretch"
                >
                  {/* Step bubble */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-0 w-10 h-10 bg-charcoal-900 border border-gold-500 flex items-center justify-center text-gold-500 font-space text-xs font-bold z-10 shadow-lg">
                    {step.step}
                  </div>

                  {/* Left spacer / content */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 sm:pr-12 text-left ${isEven ? 'sm:text-rightorder-1' : 'sm:order-2'}`}>
                    {isEven && (
                      <div className="space-y-3">
                        <span className="font-space text-[10px] tracking-widest text-gold-500 uppercase font-bold">Phase {step.step}</span>
                        <h3 className="font-serif text-xl text-white font-bold">{step.title}</h3>
                        <p className="font-sans text-xs md:text-sm text-charcoal-300 leading-relaxed">
                          {step.description}
                        </p>
                        
                        <ul className="text-xs text-charcoal-400 space-y-1 pl-4 sm:pl-0 sm:pr-0 list-none font-sans">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-center space-x-2 justify-start sm:justify-end">
                              <span className="text-gold-500">✓</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right spacer / content */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-12 text-left ${isEven ? 'sm:order-2' : 'sm:order-1'}`}>
                    {!isEven && (
                      <div className="space-y-3">
                        <span className="font-space text-[10px] tracking-widest text-gold-500 uppercase font-bold">Phase {step.step}</span>
                        <h3 className="font-serif text-xl text-white font-bold">{step.title}</h3>
                        <p className="font-sans text-xs md:text-sm text-charcoal-300 leading-relaxed">
                          {step.description}
                        </p>
                        
                        <ul className="text-xs text-charcoal-400 space-y-1 list-none font-sans">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-center space-x-2">
                              <span className="text-gold-500">✓</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                </motion.div>
              );
            })}
          </div>

          <div className="text-center pt-8">
            <button
              id="about-cta-timeline-btn"
              onClick={onOpenConsultation}
              className="bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold px-10 py-4 tracking-widest uppercase text-xs transition-colors cursor-pointer"
            >
              Initiate Process Discovery
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
