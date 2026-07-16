import React from 'react';
import { Mail, Linkedin, Github, Globe, Sparkles, Inbox, Lock } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface FooterProps {
  onOpenLeads: () => void;
}

export default function Footer({ onOpenLeads }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#f8f8f7] border-t border-neutral-200/60 py-16 text-neutral-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top half: Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-neutral-200">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center space-x-2 group">
              <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center font-extrabold text-[#dff378] text-sm tracking-widest">
                DU
              </div>
              <span className="font-sans font-extrabold text-neutral-900 text-lg tracking-tight">
                {PERSONAL_INFO.name}
              </span>
            </a>
            <p className="font-sans text-xs sm:text-sm text-neutral-400 font-bold leading-relaxed max-w-sm">
              UI/UX Designer | Landing Page Specialist | Framer Designer
            </p>
            <p className="font-sans text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-sm">
              Creating modern, user-friendly, and conversion-focused digital experiences for businesses and startups.
            </p>
          </div>

          {/* Services Col */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-mono text-[10px] text-neutral-900 font-extrabold tracking-widest uppercase">
              Services
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              {['UI/UX Design', 'Landing Page Design', 'Website Design', 'Framer Development', 'Figma Design', 'AI-Assisted Design'].map((s) => (
                <li key={s} className="hover:text-black cursor-default transition-colors">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Col */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-mono text-[10px] text-neutral-900 font-extrabold tracking-widest uppercase">
              Tools
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              {['Figma', 'Framer', 'ChatGPT', 'Lovable AI'].map((t) => (
                <li key={t} className="hover:text-black cursor-default transition-colors">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Col */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-mono text-[10px] text-neutral-900 font-extrabold tracking-widest uppercase">
              Industries
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              {['Healthcare', 'Nature & Wellness', 'Startups', 'Business Websites'].map((i) => (
                <li key={i} className="hover:text-black cursor-default transition-colors">
                  {i}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact and CRM link */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-mono text-[10px] text-neutral-900 font-extrabold tracking-widest uppercase">
              Contact
            </h5>
            <p className="font-sans text-xs text-neutral-500 leading-relaxed">
              Let's work together to create beautiful digital experiences that help your business grow.
            </p>
            
            <button
              id="footer-leads-inbox-lock-btn"
              onClick={onOpenLeads}
              className="inline-flex items-center space-x-2 text-xs font-mono text-neutral-700 hover:text-black hover:bg-neutral-200 transition-colors py-1.5 px-3 rounded-full bg-neutral-100 border border-neutral-200 font-bold cursor-pointer"
              title="Access lead CRM control center"
            >
              <Lock className="h-3 w-3" />
              <span>Inquiry Dashboard</span>
            </button>
          </div>

        </div>

        {/* Bottom half: Socials and Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-semibold">
          <div>
            <span>© {currentYear} Designer Uttam. All Rights Reserved.</span>
          </div>

          {/* Social Icons placeholders */}
          <div className="flex items-center space-x-3">
            <a
              href="mailto:futureaiuttam@gmail.com"
              className="p-2 rounded-full bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-600 hover:text-black transition-all"
              title="Email Uttam"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-600 hover:text-black transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-600 hover:text-black transition-all"
              title="Github Profile"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
