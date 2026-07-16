import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, CheckCircle2, AlertCircle, Phone, ArrowUpRight, Sparkles } from 'lucide-react';
import { LeadSubmission } from '../types';

interface ContactFormProps {
  onLeadSubmitted: () => void;
}

export default function ContactForm({ onLeadSubmitted }: ContactFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    projectType: 'Landing Page Design',
    projectDetails: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const projectTypes = [
    'Landing Page Design',
    'UI/UX Design',
    'Website Design',
    'Figma Design',
    'Framer Website Development',
    'AI-Assisted Design',
    'Other Consulting'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.projectDetails.trim()) {
      newErrors.projectDetails = 'Please provide some project details';
    } else if (formData.projectDetails.trim().length < 15) {
      newErrors.projectDetails = 'Please describe your project in at least 15 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate server request delay
    await new Promise((resolve) => setTimeout(resolve, 1400));

    // Save lead to localStorage
    const existingLeadsRaw = localStorage.getItem('uttam_leads');
    const existingLeads: LeadSubmission[] = existingLeadsRaw ? JSON.parse(existingLeadsRaw) : [];

    const newLead: LeadSubmission = {
      id: `lead_${Date.now()}`,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      businessName: formData.businessName || 'N/A',
      projectType: formData.projectType,
      projectDetails: formData.projectDetails,
      timestamp: new Date().toISOString(),
      status: 'new'
    };

    localStorage.setItem('uttam_leads', JSON.stringify([newLead, ...existingLeads]));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    onLeadSubmitted();

    // Reset Form after delay
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      businessName: '',
      projectType: 'Landing Page Design',
      projectDetails: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-12 relative"
    >
      <div className="w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column Text details */}
          <div className="lg:col-span-5 bg-white border border-neutral-200/60 rounded-[2rem] p-8 md:p-10 shadow-xs flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-full uppercase font-bold inline-block">
                Start a Project
              </span>
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#1a1a1a] tracking-tight leading-tight">
                Let's Build Something Amazing Together
              </h2>
              <p className="font-sans text-neutral-500 text-sm sm:text-base leading-relaxed">
                Looking for a modern landing page or website that attracts customers and builds trust? Fill out the form, and I'll get back to you as soon as possible.
              </p>
            </div>

            {/* Benefit Bullets */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-neutral-50/50 border border-neutral-200/40 flex items-start space-x-3.5">
                <div className="h-9 w-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 flex-shrink-0 shadow-3xs">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-neutral-800 text-sm">
                    Free Consultation Call
                  </h4>
                  <p className="font-sans text-neutral-500 text-xs mt-0.5">
                    We will define your goals, wireframes outline, and Framer delivery timelines.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-50/50 border border-neutral-200/40 flex items-start space-x-3.5">
                <div className="h-9 w-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 flex-shrink-0 shadow-3xs">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-neutral-800 text-sm">
                    Inquiry Desk
                  </h4>
                  <p className="font-sans text-neutral-500 text-xs mt-0.5">
                    Responses delivered to your email inbox within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            {/* Email signature */}
            <div className="pt-4 flex items-center space-x-3 text-xs text-neutral-500 border-t border-neutral-100">
              <Mail className="h-4 w-4 text-neutral-400" />
              <span>Contact directly:</span>
              <a
                href="mailto:futureaiuttam@gmail.com"
                className="text-black hover:underline inline-flex items-center space-x-0.5 font-bold"
              >
                <span>futureaiuttam@gmail.com</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Column Contact Card form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-[2rem] border border-neutral-200/60 bg-white shadow-xs relative">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl bg-neutral-50 border text-neutral-800 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-all ${
                            errors.fullName
                              ? 'border-red-500/50 focus:ring-red-500/50'
                              : 'border-neutral-200 focus:border-neutral-900'
                          }`}
                          placeholder="Uttam Kumar"
                        />
                        {errors.fullName && (
                          <p className="text-red-500 text-xs flex items-center space-x-1 font-semibold">
                            <AlertCircle className="h-3 w-3" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl bg-neutral-50 border text-neutral-800 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-all ${
                            errors.email
                              ? 'border-red-500/50 focus:ring-red-500/50'
                              : 'border-neutral-200 focus:border-neutral-900'
                          }`}
                          placeholder="client@company.com"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs flex items-center space-x-1 font-semibold">
                            <AlertCircle className="h-3 w-3" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl bg-neutral-50 border text-neutral-800 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-all ${
                            errors.phone
                              ? 'border-red-500/50 focus:ring-red-500/50'
                              : 'border-neutral-200 focus:border-neutral-900'
                          }`}
                          placeholder="+1 (555) 000-0000"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs flex items-center space-x-1 font-semibold">
                            <AlertCircle className="h-3 w-3" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* Business Name */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                          Business Name
                        </label>
                        <input
                          type="text"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 text-sm focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                          placeholder="SaaS Launch LLC (Optional)"
                        />
                      </div>
                    </div>

                    {/* Project Type */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                        Project Type
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 text-sm focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all cursor-pointer"
                      >
                        {projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-white text-neutral-800">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Project Details */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                        Project Details *
                      </label>
                      <textarea
                        name="projectDetails"
                        value={formData.projectDetails}
                        onChange={handleInputChange}
                        rows={4}
                        className={`w-full px-4 py-3 rounded-xl bg-neutral-50 border text-neutral-800 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-all resize-none ${
                          errors.projectDetails
                            ? 'border-red-500/50 focus:ring-red-500/50'
                            : 'border-neutral-200 focus:border-neutral-900'
                        }`}
                        placeholder="Please describe your core business, project goals, and the timeline you have in mind..."
                      />
                      {errors.projectDetails && (
                        <p className="text-red-500 text-xs flex items-center space-x-1 font-semibold">
                          <AlertCircle className="h-3 w-3" />
                          <span>{errors.projectDetails}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit CTA */}
                    <button
                      id="lead-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-3 py-4 rounded-full bg-[#1a1a1a] hover:bg-neutral-850 text-white font-extrabold text-sm tracking-wide shadow-xs transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer animate-pulse"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Get Your Free Consultation</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', damping: 20 }}
                    className="py-12 flex flex-col items-center text-center space-y-4"
                  >
                    <div className="h-16 w-16 rounded-full bg-[#dff378]/30 border border-[#dff378] flex items-center justify-center text-neutral-900">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-neutral-900">
                        Inquiry Received Successfully!
                      </h3>
                      <p className="font-sans text-neutral-500 text-xs sm:text-sm max-w-sm mx-auto">
                        Thank you for reaching out. Your details have been stored, and Designer Uttam will review your goals.
                      </p>
                    </div>
                    
                    <button
                      id="reset-form-success-btn"
                      onClick={() => setIsSuccess(false)}
                      className="px-5 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs border border-neutral-200 transition-all duration-200 cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
