import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Sparkles, Inbox } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeaderProps {
  onOpenLeads: () => void;
  leadsCount: number;
}

export default function Header({ onOpenLeads, leadsCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Results', href: '#results' },
    { name: 'Work', href: '#work' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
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
    <header
      id="header-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-neutral-200/60 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center space-x-2 group">
          <div className="h-8 w-8 rounded-full bg-black flex items-center justify-center font-bold text-white text-xs tracking-wider transition-transform group-hover:scale-105">
            DU
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold text-[#1a1a1a] tracking-tight leading-none text-sm">
              {PERSONAL_INFO.name}
            </span>
            <span className="font-mono text-[9px] text-neutral-500 tracking-wider mt-0.5 uppercase">
              UI/UX Designer
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-neutral-600 hover:text-black font-medium text-xs sm:text-sm tracking-wide transition-colors duration-200"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Availability badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white border border-neutral-200 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[9px] uppercase font-bold tracking-wider text-neutral-500">Available</span>
          </div>

          {/* Leads Inbox Tracker */}
          <button
            id="leads-inbox-btn"
            onClick={onOpenLeads}
            className="relative px-3 py-1.5 rounded-full bg-white border border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 transition-colors text-neutral-700 hover:text-black flex items-center space-x-1.5 text-xs shadow-xs"
            title="View submitted leads (Interactive Inquiry Tracker)"
          >
            <Inbox className="h-3.5 w-3.5" />
            <span className="font-medium">Lead Inbox</span>
            {leadsCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-black text-white font-bold text-[9px] flex items-center justify-center">
                {leadsCount}
              </span>
            )}
          </button>

          <a
            id="header-consultation-btn"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="px-4 py-2 rounded-full bg-[#1a1a1a] hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all duration-200"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center space-x-2">
          {/* Mobile Leads Inbox Tracker */}
          <button
            id="mobile-leads-inbox-btn"
            onClick={onOpenLeads}
            className="relative p-2 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:text-black"
          >
            <Inbox className="h-4 w-4" />
            {leadsCount > 0 && (
              <span className="absolute -top-1 -right-1 h-3.5 min-w-[14px] rounded-full bg-black text-white font-bold text-[8px] flex items-center justify-center">
                {leadsCount}
              </span>
            )}
          </button>

          {/* Toggle Menu */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-black hover:bg-neutral-50 transition-colors"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-200 px-6 py-6 flex flex-col space-y-4 shadow-lg">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-neutral-800 hover:text-black font-semibold text-base py-2 transition-colors border-b border-neutral-100"
            >
              {item.name}
            </a>
          ))}
          <a
            id="mobile-consultation-btn"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="w-full text-center py-3 rounded-full bg-[#1a1a1a] text-white font-bold text-sm shadow-sm"
          >
            Book a Call
          </a>
        </div>
      )}
    </header>
  );
}
