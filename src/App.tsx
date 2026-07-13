import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActivePage, Project } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ConsultationModal from './components/ConsultationModal';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import PortfolioView from './components/PortfolioView';
import ContactView from './components/ContactView';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Scroll to top on active page changes
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activePage]);

  // Dynamic renderer for active tab views
  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomeView 
            setActivePage={setActivePage} 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
            setSelectedProject={setSelectedProject}
          />
        );
      case 'about':
        return <AboutView onOpenConsultation={() => setIsConsultationOpen(true)} />;
      case 'services':
        return <ServicesView onOpenConsultation={() => setIsConsultationOpen(true)} />;
      case 'portfolio':
        return (
          <PortfolioView 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
          />
        );
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            setActivePage={setActivePage} 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
            setSelectedProject={setSelectedProject}
          />
        );
    }
  };

  return (
    <div id="maalavika-nirmaan-app" className="min-h-screen bg-charcoal-900 text-charcoal-100 flex flex-col justify-between selection:bg-gold-500 selection:text-charcoal-900 overflow-x-hidden">
      
      {/* 1. Global Navigation Bar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onOpenConsultation={() => setIsConsultationOpen(true)} 
      />

      {/* 2. Transitioning Page Views wrapper */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Common Footer block */}
      <Footer 
        setActivePage={setActivePage} 
        onOpenConsultation={() => setIsConsultationOpen(true)} 
      />

      {/* 4. Floating Action Buttons */}
      <WhatsAppButton />

      {/* 5. Custom Scheduling Booking Engine Modal */}
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </div>
  );
}

