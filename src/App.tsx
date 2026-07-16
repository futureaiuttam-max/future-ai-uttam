import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Results from './components/Results';
import DemoWorks from './components/DemoWorks';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import AdminLeads from './components/AdminLeads';
import Footer from './components/Footer';
import { LeadSubmission } from './types';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [newLeadsCount, setNewLeadsCount] = useState(0);

  const calculateNewLeads = () => {
    const raw = localStorage.getItem('uttam_leads');
    if (raw) {
      try {
        const leads: LeadSubmission[] = JSON.parse(raw);
        const count = leads.filter((l) => l.status === 'new').length;
        setNewLeadsCount(count);
      } catch (err) {
        console.error('Failed to parse leads count', err);
      }
    } else {
      setNewLeadsCount(0);
    }
  };

  useEffect(() => {
    calculateNewLeads();
    // Listen for storage events in case they submit in other tabs (or within CRM)
    window.addEventListener('storage', calculateNewLeads);
    return () => window.removeEventListener('storage', calculateNewLeads);
  }, []);

  const handleUpdateLeadsCount = (count: number) => {
    setNewLeadsCount(count);
  };

  const handleLeadSubmitted = () => {
    calculateNewLeads();
  };

  return (
    <div className="min-h-screen bg-[#f8f8f7] text-[#1a1a1a] selection:bg-[#dff378] selection:text-[#1a1a1a] scroll-smooth">
      {/* Sticky Premium Header */}
      <Header
        onOpenLeads={() => setIsAdminOpen(true)}
        leadsCount={newLeadsCount}
      />

      {/* Main Sections */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Modern Bento background container layout */}

        <Hero />
        <About />
        <Services />
        <Results />
        <DemoWorks />
        <Testimonials />
        <ContactForm onLeadSubmitted={handleLeadSubmitted} />
      </main>

      {/* Footer containing credentials, sitemaps */}
      <Footer onOpenLeads={() => setIsAdminOpen(true)} />

      {/* CRM Admin Drawer Modal */}
      <AdminLeads
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onUpdateLeadsCount={handleUpdateLeadsCount}
      />
    </div>
  );
}
