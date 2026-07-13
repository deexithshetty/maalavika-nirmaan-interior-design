import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    budget: '15-30-lakhs',
    timeline: '1-3-months',
    method: 'studio',
    date: '',
    time: '11:00',
    notes: ''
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

  const validateStep1 = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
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
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validateStep2 = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.date) tempErrors.date = 'Please select a preferred date';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 2) {
      if (validateStep2()) {
        setIsSubmitted(true);
        // Persist booking in local storage for real client tracking simulation
        const bookings = JSON.parse(localStorage.getItem('mn_bookings') || '[]');
        bookings.push({
          ...formData,
          id: Math.random().toString(36).substring(2, 9),
          createdAt: new Date().toISOString()
        });
        localStorage.setItem('mn_bookings', JSON.stringify(bookings));
      }
    }
  };

  const handleReset = () => {
    setStep(1);
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'residential',
      budget: '15-30-lakhs',
      timeline: '1-3-months',
      method: 'studio',
      date: '',
      time: '11:00',
      notes: ''
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="consultation-modal-portal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            id="consultation-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            id="consultation-modal-card"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-2xl bg-charcoal-800 border border-gold-500/20 shadow-2xl overflow-hidden z-10"
          >
            {/* Visual glow background decoration */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="p-6 md:p-8 border-b border-charcoal-700 flex justify-between items-center">
              <div>
                <span className="font-space text-[10px] tracking-[0.3em] text-gold-500 font-semibold uppercase">
                  Maalavika Nirmaan Studio
                </span>
                <h3 className="font-serif text-2xl text-white mt-1">
                  {isSubmitted ? 'Appointment Confirmed' : 'Request Private Consultation'}
                </h3>
              </div>
              <button
                id="consultation-modal-close"
                onClick={onClose}
                className="text-charcoal-400 hover:text-white transition-colors p-2 focus:outline-none cursor-pointer"
                aria-label="Close Modal"
              >
                <LucideIcon name="X" className="w-5 h-5" />
              </button>
            </div>

            {/* Content / Form */}
            <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto">
              {!isSubmitted ? (
                <form id="consultation-form" onSubmit={handleSubmit} className="space-y-6">
                  {/* Step Indicators */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                        step === 1 ? 'bg-gold-500 text-charcoal-900' : 'bg-gold-500/20 text-gold-400'
                      }`}>
                        1
                      </span>
                      <span className={`text-xs tracking-wider uppercase ${step === 1 ? 'text-white font-medium' : 'text-charcoal-400'}`}>
                        Details
                      </span>
                    </div>
                    <div className="w-8 h-[1px] bg-charcoal-700" />
                    <div className="flex items-center space-x-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                        step === 2 ? 'bg-gold-500 text-charcoal-900' : 'bg-charcoal-700 text-charcoal-400'
                      }`}>
                        2
                      </span>
                      <span className={`text-xs tracking-wider uppercase ${step === 2 ? 'text-white font-medium' : 'text-charcoal-400'}`}>
                        Zoning & Schedule
                      </span>
                    </div>
                  </div>

                  {step === 1 ? (
                    /* Step 1: Personal and Project Info */
                    <div className="space-y-4 animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`w-full bg-charcoal-900 border ${
                              errors.name ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                            } text-white px-4 py-3 rounded-none outline-none transition-colors text-sm font-sans`}
                            placeholder="John Doe"
                          />
                          {errors.name && <span className="text-[11px] text-red-500 mt-1 block">{errors.name}</span>}
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`w-full bg-charcoal-900 border ${
                              errors.phone ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                            } text-white px-4 py-3 rounded-none outline-none transition-colors text-sm`}
                            placeholder="9876543210"
                          />
                          {errors.phone && <span className="text-[11px] text-red-500 mt-1 block">{errors.phone}</span>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-charcoal-900 border ${
                            errors.email ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                          } text-white px-4 py-3 rounded-none outline-none transition-colors text-sm`}
                          placeholder="johndoe@example.com"
                        />
                        {errors.email && <span className="text-[11px] text-red-500 mt-1 block">{errors.email}</span>}
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                          Project Space Category
                        </label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none transition-colors text-sm"
                        >
                          <option value="residential">Complete Residential Villa/Apartment</option>
                          <option value="commercial">Commercial Office / Boutique Lounge</option>
                          <option value="modular-kitchen">Premium Modular Kitchen</option>
                          <option value="living-room">Living Room & Lounge Area</option>
                          <option value="bedroom">Master Bedroom Suite</option>
                          <option value="lighting">Ceiling & Lighting Remodel</option>
                          <option value="renovation">Complete Structural Renovation</option>
                        </select>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold px-6 py-3 tracking-widest uppercase text-xs flex items-center space-x-2 transition-colors cursor-pointer"
                        >
                          <span>Next Step</span>
                          <LucideIcon name="ArrowRight" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Step 2: Budget and Timeline */
                    <div className="space-y-4 animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Project Budget Estimate
                          </label>
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                            className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none transition-colors text-sm"
                          >
                            <option value="10-15-lakhs">INR 10L - 15L (Premium Wardrobes & Kitchen)</option>
                            <option value="15-30-lakhs">INR 15L - 30L (Turnkey 3BHK Apartment)</option>
                            <option value="30-50-lakhs">INR 30L - 50L (Luxury Duplex Flat)</option>
                            <option value="50-lakhs-plus">INR 50L+ (Bespoke Luxury Villa / Estate)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Intended Start Timeline
                          </label>
                          <select
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleInputChange}
                            className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none transition-colors text-sm"
                          >
                            <option value="immediate">Immediate (Ready to initiate civil works)</option>
                            <option value="1-3-months">Within 1 to 3 Months</option>
                            <option value="3-6-months">Within 3 to 6 Months</option>
                            <option value="planning">Just browsing / early planning stage</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-1">
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Consultation Mode
                          </label>
                          <select
                            name="method"
                            value={formData.method}
                            onChange={handleInputChange}
                            className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none transition-colors text-sm"
                          >
                            <option value="studio">Studio Meeting (Jubilee Hills)</option>
                            <option value="site">On-Site Visualization</option>
                            <option value="video">Bespoke Video Consultation</option>
                          </select>
                        </div>

                        <div className="md:col-span-1">
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            min={new Date().toISOString().split('T')[0]}
                            className={`w-full bg-charcoal-900 border ${
                              errors.date ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
                            } text-white px-4 py-3 rounded-none outline-none transition-colors text-sm`}
                          />
                          {errors.date && <span className="text-[11px] text-red-500 mt-1 block">{errors.date}</span>}
                        </div>

                        <div className="md:col-span-1">
                          <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                            Preferred Time
                          </label>
                          <select
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none transition-colors text-sm"
                          >
                            <option value="10:00">10:00 AM</option>
                            <option value="11:30">11:30 AM</option>
                            <option value="14:00">02:00 PM</option>
                            <option value="15:30">03:30 PM</option>
                            <option value="17:00">05:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-widest text-charcoal-300 mb-2 font-medium">
                          Design Brief / Special Notes
                        </label>
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full bg-charcoal-900 border border-charcoal-700 focus:border-gold-500 text-white px-4 py-3 rounded-none outline-none transition-colors text-sm font-sans"
                          placeholder="Tell us about your space, dimensions, or specific aesthetic references..."
                        />
                      </div>

                      <div className="pt-4 flex justify-between">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="border border-charcoal-700 hover:border-white text-white px-6 py-3 tracking-widest uppercase text-xs flex items-center space-x-2 transition-colors cursor-pointer"
                        >
                          <span>Back</span>
                        </button>

                        <button
                          type="submit"
                          className="bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold px-6 py-3 tracking-widest uppercase text-xs flex items-center space-x-2 transition-colors cursor-pointer"
                        >
                          <span>Book Appointment</span>
                          <LucideIcon name="Check" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              ) : (
                /* Success screen */
                <div id="booking-success-container" className="text-center py-8 space-y-6 animate-fadeIn">
                  <div className="w-20 h-20 bg-gold-500/10 border border-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <LucideIcon name="CheckCircle2" className="w-10 h-10 text-gold-500 animate-pulse" />
                  </div>
                  
                  <div className="max-w-md mx-auto space-y-2">
                    <p className="font-serif text-3xl text-white">Your Slot is Secured</p>
                    <p className="text-sm text-charcoal-300 leading-relaxed font-sans">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Our custom scheduling module has successfully registered your consultation request for <strong className="text-white">{new Date(formData.date).toLocaleDateString(undefined, {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'})} at {formData.time}</strong>.
                    </p>
                  </div>

                  <div className="bg-charcoal-900/60 border border-charcoal-700 p-4 max-w-sm mx-auto text-left space-y-2 rounded-none">
                    <p className="text-[10px] uppercase tracking-widest text-gold-500 font-mono font-bold">What happens next?</p>
                    <ul className="text-xs text-charcoal-300 space-y-1.5 list-disc pl-4 font-sans">
                      <li>Our client relationship manager will call you within 2 business hours.</li>
                      <li>We will send a calendar invite with the studio coordinates (Jubilee Hills, Hyderabad).</li>
                      <li>A curated PDF catalog will be shared via email to inspire your session.</li>
                    </ul>
                  </div>

                  <button
                    id="booking-success-reset"
                    onClick={handleReset}
                    className="bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold px-8 py-3 tracking-widest uppercase text-xs transition-colors cursor-pointer"
                  >
                    Return to Studio Website
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
