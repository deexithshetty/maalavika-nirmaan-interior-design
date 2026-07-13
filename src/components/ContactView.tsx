import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    budget: '15-30-lakhs',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your full name';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-()]/g, ''))) {
      tempErrors.phone = '10-digit phone number is required';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Please share a brief message about your space';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      // Simulating database storage for contact inquiries
      const inquiries = JSON.parse(localStorage.getItem('mn_inquiries') || '[]');
      inquiries.push({
        ...formData,
        id: Math.random().toString(36).substring(2, 9),
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('mn_inquiries', JSON.stringify(inquiries));
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'residential',
      budget: '15-30-lakhs',
      message: ''
    });
  };

  // Open Google Maps coordinates for Jubilee Hills Rd 36 Hyderabad
  const handleOpenMaps = () => {
    const url = 'https://maps.google.com/?q=Road+No.+36,+Jubilee+Hills,+Hyderabad,+Telangana+500033';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="contact-view" className="w-full pt-24 bg-charcoal-900 text-charcoal-100">
      
      {/* 1. Page Header */}
      <section id="contact-header" className="relative py-20 bg-charcoal-950 overflow-hidden border-b border-charcoal-850">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,144,71,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-4">
          <span className="font-space text-xs tracking-[0.35em] text-gold-500 uppercase block font-semibold">
            Connect with the Studio
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-bold leading-none tracking-tight">
            Contact Coordinates
          </h1>
          <p className="font-sans text-sm md:text-lg text-charcoal-300 max-w-3xl leading-relaxed">
            Reach out to our designers today. Visit our private design lounge in Jubilee Hills, Hyderabad or drop us an email regarding your custom layouts.
          </p>
        </div>
      </section>

      {/* 2. Core Contact Channels & Form Grid */}
      <section id="contact-body" className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Coordinates Details Column (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="font-space text-xs tracking-widest text-gold-500 uppercase font-bold">Studio Office</span>
              <h2 className="font-serif text-3xl text-white font-bold">Our flagship lounge</h2>
              <div className="w-16 h-[2px] bg-gold-500" />
            </div>

            <p className="font-sans text-sm text-charcoal-300 leading-relaxed">
              We welcome clients to our showcase library. Here, you can inspect marble tiles, textured wallpapers, veneer woods, and Blum kitchen mechanisms firsthand.
            </p>

            <div className="space-y-6 pt-2">
              <div className="flex items-start space-x-4 bg-charcoal-850 p-5 border border-charcoal-800">
                <div className="w-10 h-10 bg-gold-500/5 border border-gold-500/20 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                  <LucideIcon name="MapPin" className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-bold text-sm uppercase tracking-wide">Main Address</h4>
                  <p className="text-xs text-charcoal-300 leading-relaxed font-sans">
                    Road No. 36, Jubilee Hills,<br />
                    Opposite Metro Pillar 1630,<br />
                    Hyderabad, Telangana - 500033
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-charcoal-850 p-5 border border-charcoal-800">
                <div className="w-10 h-10 bg-gold-500/5 border border-gold-500/20 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                  <LucideIcon name="Clock" className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-bold text-sm uppercase tracking-wide">Business Hours</h4>
                  <p className="text-xs text-charcoal-300 font-sans">
                    Monday to Saturday: 10:00 AM – 07:00 PM<br />
                    <span className="text-gold-500 italic">Sunday: Private appointments only</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-charcoal-850 p-5 border border-charcoal-800">
                <div className="w-10 h-10 bg-gold-500/5 border border-gold-500/20 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                  <LucideIcon name="Phone" className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-bold text-sm uppercase tracking-wide">Studio Helpline</h4>
                  <p className="text-xs text-charcoal-300 font-sans">
                    General Queries: <a href="tel:+919876543210" className="text-white hover:text-gold-400 font-semibold">+91 98765 43210</a><br />
                    Principal Designer: <a href="tel:+919876543211" className="text-white hover:text-gold-400 font-semibold">+91 98765 43211</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column (Right) */}
          <div className="lg:col-span-7 bg-charcoal-850 border border-charcoal-800 p-8 md:p-10 shadow-xl relative">
            <div className="absolute top-0 left-0 w-12 h-[2px] bg-gold-500" />
            <div className="absolute top-0 left-0 w-[2px] h-12 bg-gold-500" />

            {!isSubmitted ? (
              <form id="contact-inquiry-form" onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-white font-bold">Inquire About Design</h3>
                  <p className="text-xs text-charcoal-400 mt-1">Our designers respond within two working hours with a customized PDF brochure.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-charcoal-900 border ${
                        errors.name ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                      } text-white px-4 py-3 rounded-none outline-none text-xs md:text-sm`}
                      placeholder="Jane Doe"
                    />
                    {errors.name && <span className="text-[11px] text-red-500 mt-1 block">{errors.name}</span>}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full bg-charcoal-900 border ${
                        errors.phone ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                      } text-white px-4 py-3 rounded-none outline-none text-xs md:text-sm`}
                      placeholder="9876543210"
                    />
                    {errors.phone && <span className="text-[11px] text-red-500 mt-1 block">{errors.phone}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-charcoal-900 border ${
                      errors.email ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                    } text-white px-4 py-3 rounded-none outline-none text-xs md:text-sm`}
                    placeholder="janedoe@example.com"
                  />
                  {errors.email && <span className="text-[11px] text-red-500 mt-1 block">{errors.email}</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">Project Area</label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none text-xs md:text-sm"
                    >
                      <option value="residential">Luxury Villa / Penthouse</option>
                      <option value="commercial">Bespoke Workspace / Lounge</option>
                      <option value="modular-kitchen">Modular European Kitchen</option>
                      <option value="remodel">Select Room Makeover</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">Estimated Budget</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none text-xs md:text-sm"
                    >
                      <option value="10-15-lakhs">INR 10L - 15L</option>
                      <option value="15-30-lakhs">INR 15L - 30L</option>
                      <option value="30-50-lakhs">INR 30L - 50L</option>
                      <option value="50-lakhs-plus">INR 50L+ (Luxury Villa)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">Briefly describe your requirements *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className={`w-full bg-charcoal-900 border ${
                      errors.message ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                    } text-white px-4 py-3 rounded-none outline-none text-xs md:text-sm font-sans`}
                    placeholder="What are the dimensions, material preferences, or layout ideas you wish to incorporate?"
                  />
                  {errors.message && <span className="text-[11px] text-red-500 mt-1 block">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold py-4 tracking-widest uppercase text-xs transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            ) : (
              /* Success confirmation body */
              <div id="contact-success-container" className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="w-16 h-16 bg-gold-500/10 border border-gold-500 rounded-full flex items-center justify-center mx-auto">
                  <LucideIcon name="Check" className="text-gold-500 w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-white">Inquiry Received</h3>
                  <p className="text-xs md:text-sm text-charcoal-300 leading-relaxed max-w-sm mx-auto font-sans">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Your inquiry has been logged in our regional database. Lead designer Maalavika Reddy has been notified.
                  </p>
                </div>
                <div className="bg-charcoal-900 border border-charcoal-800 p-4 max-w-xs mx-auto text-left text-xs text-charcoal-400 space-y-1 rounded-none font-sans">
                  <p className="font-bold text-[10px] uppercase text-gold-500 font-mono">Next Steps:</p>
                  <p>1. We are preparing a custom design PDF catalog matching the {formData.projectType === 'residential' ? 'Residential' : 'Modular Kitchen'} segment.</p>
                  <p>2. We will contact you at <strong className="text-white">{formData.phone}</strong> shortly to review site availability.</p>
                </div>
                <button
                  id="contact-success-reset"
                  onClick={handleReset}
                  className="border border-charcoal-700 hover:border-white text-white px-6 py-2.5 text-xs uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 3. Custom Google Maps Placeholder Section */}
      <section id="google-maps-section" className="py-24 bg-charcoal-950 border-t border-charcoal-850 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <span className="font-space text-xs tracking-[0.3em] text-gold-500 uppercase block font-semibold">Flagship Coordinates</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-none">Find us in Jubilee Hills</h2>
              <p className="text-xs text-charcoal-400 font-sans mt-1">Directly situated along the Jubilee Hills main road, opposite Metro Pillar 1630.</p>
            </div>
            
            <button
              id="maps-direction-btn"
              onClick={handleOpenMaps}
              className="border border-gold-500/30 hover:border-gold-500 bg-gold-500/5 text-white hover:text-charcoal-900 hover:bg-gold-500 px-6 py-3 tracking-widest text-xs uppercase font-bold transition-all duration-300 flex items-center space-x-2 rounded-none cursor-pointer"
            >
              <LucideIcon name="MapPin" className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </button>
          </div>

          {/* Premium Vector SVG styled Map Representation */}
          <div 
            id="vector-map-canvas" 
            onClick={handleOpenMaps}
            className="w-full h-96 sm:h-[450px] bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/45 transition-all duration-500 relative cursor-pointer overflow-hidden p-1 select-none"
          >
            {/* Ambient Map Grid Vector Art */}
            <svg 
              className="w-full h-full text-charcoal-800 opacity-65" 
              viewBox="0 0 1000 450" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Grid block textures */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="1000" height="450" fill="url(#grid)" />

              {/* Major Roads (Teal/Charcoal styled lines) */}
              <line x1="50" y1="225" x2="950" y2="225" stroke="#333333" strokeWidth="32" strokeLinecap="round" />
              <line x1="50" y1="225" x2="950" y2="225" stroke="#222222" strokeWidth="24" strokeLinecap="round" />
              <text x="320" y="229" fill="#555555" fontSize="10" fontFamily="monospace" letterSpacing="2">ROAD NO. 36 JUBILEE HILLS</text>

              {/* Side intersecting roads */}
              <line x1="200" y1="50" x2="200" y2="400" stroke="#222222" strokeWidth="16" />
              <text x="140" y="90" fill="#444444" fontSize="8" transform="rotate(-90 140 90)" fontFamily="monospace">METRO AVENUE</text>

              <line x1="800" y1="50" x2="800" y2="400" stroke="#222222" strokeWidth="16" />
              <text x="815" y="100" fill="#444444" fontSize="8" transform="rotate(90 815 100)" fontFamily="monospace">FILM NAGAR ROAD</text>

              {/* Metro Track Line (represented in Gold/Yellow) */}
              <line x1="50" y1="200" x2="950" y2="200" stroke="#C5A880" strokeWidth="4" strokeDasharray="10, 5" opacity="0.3" />
              <circle cx="500" cy="200" r="6" fill="#B89047" opacity="0.5" />
              <text x="515" y="195" fill="#B89047" fontSize="8" fontFamily="monospace" letterSpacing="1">HYDERABAD METRO BLUE LINE</text>

              {/* Surrounding Landmark Zones */}
              <rect x="100" y="100" width="80" height="40" fill="#18181B" stroke="#27272A" strokeWidth="1" />
              <text x="110" y="125" fill="#555555" fontSize="9" fontFamily="sans-serif">KBR Park</text>

              <rect x="700" y="300" width="85" height="45" fill="#18181B" stroke="#27272A" strokeWidth="1" />
              <text x="710" y="325" fill="#555555" fontSize="9" fontFamily="sans-serif">Chutneys</text>

              <rect x="300" y="300" width="105" height="45" fill="#18181B" stroke="#27272A" strokeWidth="1" />
              <text x="310" y="325" fill="#555555" fontSize="8" fontFamily="sans-serif">Peddamma Temple</text>
            </svg>

            {/* Custom Overlay Pin Container (Placed on Road 36 center-right) */}
            <div className="absolute top-[40%] left-[45%] md:left-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              {/* Outer Pulsing Wave */}
              <div className="w-10 h-10 bg-gold-500/20 rounded-full flex items-center justify-center relative animate-pulse">
                <div className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center animate-bounce shadow-xl">
                  {/* Inner Pin Dot */}
                  <div className="w-2.5 h-2.5 bg-charcoal-900 rounded-full" />
                </div>
              </div>
              
              {/* Active Studio Flag Overlay */}
              <div className="bg-charcoal-950/95 border border-gold-500 px-4 py-2.5 text-center shadow-2xl mt-2 select-none pointer-events-none">
                <span className="font-serif text-white text-xs font-bold tracking-wider block">MAALAVIKA NIRMAAN</span>
                <span className="font-mono text-[8px] text-gold-500 uppercase tracking-widest block mt-0.5">Flagship Studio Lounge</span>
              </div>
            </div>

            {/* Interactivity Indicator */}
            <div className="absolute bottom-4 right-4 bg-charcoal-950/80 backdrop-blur-md px-4 py-2 border border-charcoal-800 text-[10px] tracking-widest uppercase font-mono text-charcoal-400 flex items-center space-x-2">
              <LucideIcon name="ArrowUpRight" className="w-3.5 h-3.5 text-gold-500" />
              <span>Interactive Simulator: Click to open coordinates</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
