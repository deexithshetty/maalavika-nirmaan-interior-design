export type ActivePage = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export interface Project {
  id: string;
  title: string;
  category: 'residential' | 'commercial' | 'modular-kitchen' | 'living-room' | 'bedroom' | 'false-ceiling' | 'lighting' | 'renovation';
  categoryLabel: string;
  image: string;
  galleryImages?: string[];
  description: string;
  location: string;
  year: string;
  size: string;
  client: string;
  highlights: string[];
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  iconName: string; // Lucide icon mapping name
  description: string;
  detailedDescription: string;
  image: string;
  features: string[];
  galleryImages: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  projectType: string;
  image: string;
}

export interface Stat {
  id: string;
  value: string;
  numberValue: number;
  suffix: string;
  label: string;
  description: string;
}

export interface TimelineStep {
  step: string; // e.g. "01"
  title: string;
  description: string;
  details: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'process' | 'pricing' | 'materials';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}
