import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Check, Mail, Phone, Calendar, Download, RefreshCw, FolderClosed, Archive, Layers } from 'lucide-react';
import { LeadSubmission } from '../types';

interface AdminLeadsProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateLeadsCount: (count: number) => void;
}

export default function AdminLeads({ isOpen, onClose, onUpdateLeadsCount }: AdminLeadsProps) {
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'contacted' | 'archived'>('all');

  const loadLeads = () => {
    const raw = localStorage.getItem('uttam_leads');
    if (raw) {
      setLeads(JSON.parse(raw));
    } else {
      setLeads([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadLeads();
    }
  }, [isOpen]);

  useEffect(() => {
    const newLeads = leads.filter(l => l.status === 'new').length;
    onUpdateLeadsCount(newLeads);
  }, [leads]);

  const seedMockLeads = () => {
    const mockLeads: LeadSubmission[] = [
      {
        id: 'mock_1',
        fullName: 'Dr. Sarah Mitchell',
        email: 's.mitchell@valleyhealth.com',
        phone: '+1 (555) 349-2041',
        businessName: 'Valley Healthcare Clinic',
        projectType: 'Healthcare Landing Page',
        projectDetails: 'Need an elegant, conversion-focused landing page for our new pediatric outpatient services. Integration with our patient booking API is desired.',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), // 4 hours ago
        status: 'new'
      },
      {
        id: 'mock_2',
        fullName: 'Marcus Sterling',
        email: 'marcus@getveloce.io',
        phone: '+1 (415) 883-9112',
        businessName: 'Veloce AI',
        projectType: 'Framer Website Development',
        projectDetails: 'We recently finished our series A funding and need a premium, high-converting homepage build in Framer. We have Figma wireframes ready to go.',
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 24 hours ago
        status: 'contacted'
      },
      {
        id: 'mock_3',
        fullName: 'Aria Greenwell',
        email: 'aria@bloomwellness.org',
        phone: '+1 (503) 774-3290',
        businessName: 'Bloom Wellness Co.',
        projectType: 'Website Design',
        projectDetails: 'Seeking a calm, nature-centric website layout for our organic tea and yoga workshop startup. Visually aesthetic with smooth interactions.',
        timestamp: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
        status: 'new'
      }
    ];

    const raw = localStorage.getItem('uttam_leads');
    const existing: LeadSubmission[] = raw ? JSON.parse(raw) : [];
    // Append but avoid duplicate mock IDs
    const filteredExisting = existing.filter(l => !l.id.startsWith('mock_'));
    const combined = [...mockLeads, ...filteredExisting];
    localStorage.setItem('uttam_leads', JSON.stringify(combined));
    setLeads(combined);
  };

  const updateLeadStatus = (id: string, newStatus: 'new' | 'contacted' | 'archived') => {
    const updated = leads.map(l => l.id === id ? { ...l, status: newStatus } : l);
    localStorage.setItem('uttam_leads', JSON.stringify(updated));
    setLeads(updated);
  };

  const deleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    localStorage.setItem('uttam_leads', JSON.stringify(updated));
    setLeads(updated);
  };

  const clearAllLeads = () => {
    if (confirm('Are you sure you want to clear all leads? This cannot be undone.')) {
      localStorage.removeItem('uttam_leads');
      setLeads([]);
    }
  };

  const exportLeadsAsJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(leads, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "designer_uttam_portfolio_leads.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Filter leads
  const filteredLeads = leads.filter(lead => {
    if (activeTab === 'all') return true;
    return lead.status === activeTab;
  });

  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
            className="relative w-full max-w-2xl bg-white border-l border-neutral-200 h-full shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-950">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-lg text-neutral-900">
                    Lead Inquiry Dashboard
                  </h3>
                  <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest font-bold">
                    Interactive CRM Simulation Panel
                  </p>
                </div>
              </div>

              <button
                id="close-leads-dashboard-btn"
                onClick={onClose}
                className="p-2 rounded-full bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Actions Panel */}
            <div className="p-4 bg-neutral-50/50 border-b border-neutral-200 flex flex-wrap gap-2 justify-between items-center">
              <div className="flex gap-2">
                <button
                  id="seed-mock-leads-btn"
                  onClick={seedMockLeads}
                  className="px-3.5 py-1.5 rounded-full bg-black hover:bg-neutral-850 text-[#dff378] text-xs font-extrabold flex items-center space-x-1.5 transition-all shadow-3xs cursor-pointer"
                  title="Load simulated client submissions to test filters"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Seed Demo Leads</span>
                </button>

                {leads.length > 0 && (
                  <button
                    id="export-leads-btn"
                    onClick={exportLeadsAsJson}
                    className="px-3.5 py-1.5 rounded-full bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-800 text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export JSON</span>
                  </button>
                )}
              </div>

              {leads.length > 0 && (
                <button
                  id="clear-all-leads-btn"
                  onClick={clearAllLeads}
                  className="px-3.5 py-1.5 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-extrabold flex items-center space-x-1 transition-all cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear DB</span>
                </button>
              )}
            </div>

            {/* Tabs Selector */}
            <div className="flex border-b border-neutral-200 px-6 bg-neutral-50/30">
              {(['all', 'new', 'contacted', 'archived'] as const).map((tab) => {
                const count = tab === 'all' 
                ? leads.length 
                : leads.filter(l => l.status === tab).length;
                return (
                  <button
                    key={tab}
                    id={`leads-tab-${tab}`}
                    onClick={() => setActiveTab(tab)}
                    className={`py-3.5 px-3 border-b-2 text-xs font-extrabold uppercase tracking-widest transition-all relative cursor-pointer ${
                      activeTab === tab
                        ? 'border-neutral-900 text-neutral-900'
                        : 'border-transparent text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    <span>{tab}</span>
                    {count > 0 && (
                      <span className="ml-1.5 py-0.5 px-1.5 text-[9px] font-extrabold rounded-full bg-neutral-200 text-neutral-700">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Leads List container */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50/50 space-y-4 shadow-3xs"
                  >
                    {/* Top Row: Client Name, Date and Status Actions */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2.5">
                          <h4 className="font-sans font-extrabold text-neutral-900 text-sm">
                            {lead.fullName}
                          </h4>
                          {lead.status === 'new' && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1a1a1a] animate-pulse" />
                          )}
                        </div>
                        {lead.businessName && lead.businessName !== 'N/A' && (
                          <p className="font-sans text-xs text-neutral-500 font-bold">
                            {lead.businessName}
                          </p>
                        )}
                      </div>

                      {/* Status Buttons */}
                      <div className="flex items-center space-x-1">
                        {lead.status === 'new' && (
                          <button
                            onClick={() => updateLeadStatus(lead.id, 'contacted')}
                            className="p-1.5 rounded-md bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                            title="Mark as Contacted"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {lead.status === 'contacted' && (
                          <button
                            onClick={() => updateLeadStatus(lead.id, 'new')}
                            className="p-1.5 rounded-md bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                            title="Mark as New/Uncontacted"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {lead.status !== 'archived' ? (
                          <button
                            onClick={() => updateLeadStatus(lead.id, 'archived')}
                            className="p-1.5 rounded-md bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                            title="Archive Lead"
                          >
                            <Archive className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => updateLeadStatus(lead.id, 'new')}
                            className="p-1.5 rounded-md bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                            title="Restore from Archive"
                          >
                            <FolderClosed className="h-3.5 w-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="p-1.5 rounded-md bg-white border border-neutral-200 hover:bg-red-50 text-neutral-500 hover:text-red-600 transition-colors cursor-pointer"
                          title="Delete Permanently"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Metadata Section */}
                    <div className="grid grid-cols-2 gap-3 py-3 border-y border-neutral-200 text-xs">
                      <div className="flex items-center space-x-2 text-neutral-600 font-semibold">
                        <Mail className="h-3.5 w-3.5 text-neutral-400" />
                        <span className="truncate">{lead.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-neutral-600 font-semibold">
                        <Phone className="h-3.5 w-3.5 text-neutral-400" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-neutral-600 font-semibold col-span-2">
                        <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                        <span>{formatDate(lead.timestamp)}</span>
                      </div>
                    </div>

                    {/* Project Category / details */}
                    <div className="space-y-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-[#dff378] border border-neutral-300/40 text-neutral-900 font-mono text-[9px] uppercase tracking-wider font-extrabold inline-block">
                        {lead.projectType}
                      </span>
                      <p className="font-sans text-neutral-700 text-xs leading-relaxed pt-1 whitespace-pre-line font-medium">
                        {lead.projectDetails}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-center space-y-3.5 text-neutral-400">
                  <Layers className="h-10 w-10 text-neutral-300" />
                  <div>
                    <h5 className="font-sans font-extrabold text-neutral-600 text-sm">
                      No Leads Found
                    </h5>
                    <p className="font-sans text-neutral-500 text-xs max-w-xs mt-1 leading-normal font-semibold">
                      Submit the Contact Form on the landing page or click 'Seed Demo Leads' to load placeholder records.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
