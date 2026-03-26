import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Rocket, Sparkles, Target, Zap, Mountain, Users, MessageSquare, BookOpen, Download, Globe, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/about' },
    { 
      name: 'Programs', 
      href: '/programs',
      dropdown: [
        { name: 'All Programs', href: '/programs', icon: Sparkles, desc: 'Overview of all tracks' },
        { name: 'Ignite Cohort', href: '/programs', icon: Zap, desc: '8-week validation sprint' },
        { name: 'Core Incubation', href: '/programs', icon: Rocket, desc: '12-week growth journey' },
        { name: 'Village Labs', href: '/programs', icon: Mountain, desc: 'Rural innovation residencies' },
        { name: 'Specialized Tracks', href: '/programs', icon: Target, desc: 'Tailored for specific niches' },
      ]
    },
    { name: 'Builder Nest', href: '/builder-nest' },
    { 
      name: 'Community', 
      href: '/community',
      dropdown: [
        { name: 'All Hubs', href: '/community', icon: Globe, desc: 'Our localized network' },
        { name: 'Startups', href: '/startups', icon: Rocket, desc: 'Founders in action' },
        { name: 'Partner Hub', href: '/partners', icon: Users, desc: 'Ecosystem collaborators' },
        { name: 'Alumni Network', href: '/community', icon: GraduationCap, desc: 'Join past builders' },
        { name: 'WhatsApp Groups', href: '/community', icon: MessageSquare, desc: 'Real-time discussions' },
      ]
    },
    { 
      name: 'Resources', 
      href: '/resources-page',
      dropdown: [
        { name: 'WissionOS Toolkit', href: '/resources-page', icon: Target, desc: 'Our core framework' },
        { name: 'Founder Library', href: '/resources-page', icon: BookOpen, desc: 'Knowledge systems' },
        { name: 'Downloadables', href: '/resources-page', icon: Download, desc: 'Templates & tools' },
        { name: 'Media & Press', href: '/media', icon: Sparkles, desc: 'In the news' },
      ]
    },
    { name: 'Events', href: '/events' },
    { 
      name: 'More', 
      href: '#',
      dropdown: [
        { name: 'Impact', href: '/about', icon: Target, desc: 'Our shared progress' },
        { name: 'Contact', href: '/contact', icon: MessageSquare, desc: 'Talk to a builder' },
        { name: 'FAQ', href: '/faq', icon: BookOpen, desc: 'Common queries' },
      ]
    },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-2' : 'py-4 lg:py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative flex justify-between items-center px-4 lg:px-8 h-16 lg:h-20 transition-all duration-500 rounded-2xl lg:rounded-[2rem] border ${isScrolled ? 'bg-white/95 backdrop-blur-2xl border-[#D9D9D9] shadow-[0_4px_30px_rgba(0,0,0,0.08)]' : 'bg-white/60 backdrop-blur-md border-[#D9D9D9]/60'}`}>
          {/* Logo */}
          <Link className="flex items-center space-x-3 group z-10" to="/">
            <div className="w-10 h-10 lg:w-11 lg:h-11 bg-[#4280F4] rounded-xl lg:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-[#4280F4]/40 group-hover:scale-105 transition-all duration-300">
              <svg className="w-5 h-5 lg:w-6 lg:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl lg:text-2xl font-black text-[#000000] tracking-tight">Axibator</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link 
                  to={link.href}
                  className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${pathname === link.href ? 'text-[#4280F4] bg-[#4280F4]/8' : 'text-[#000000] hover:text-[#4280F4] hover:bg-[#4280F4]/5'}`}
                >
                  <span>{link.name}</span>
                  {link.dropdown && <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 opacity-50" />}
                </Link>

                {link.dropdown && (
                  <div className="absolute top-[calc(100%+0.75rem)] left-1/2 -translate-x-1/2 w-72 bg-white border border-[#D9D9D9] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 translate-y-3 transition-all duration-300 overflow-hidden">
                    <div className="p-3 grid gap-0.5">
                      {link.dropdown.map((item) => (
                        <Link 
                          key={item.name} 
                          to={item.href}
                          className="flex items-center p-3 rounded-xl text-[#000000] hover:bg-[#4280F4]/5 transition-all duration-150 group/item"
                        >
                          <div className="w-9 h-9 bg-[#4280F4]/8 rounded-lg flex items-center justify-center mr-3 group-hover/item:bg-[#4280F4] group-hover/item:shadow-md transition-all duration-200">
                            <item.icon className="w-4 h-4 text-[#4280F4] group-hover/item:text-white transition-colors duration-200" />
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-semibold group-hover/item:text-[#4280F4] transition-colors">{item.name}</div>
                            <div className="text-[10px] font-medium text-[#000000]/40 uppercase tracking-wider">{item.desc}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <Link 
              className="hidden sm:inline-flex items-center px-5 py-2.5 lg:px-7 lg:py-3 text-sm lg:text-sm font-bold text-white bg-[#4280F4] hover:bg-[#2563EB] rounded-xl shadow-lg hover:shadow-[#4280F4]/30 hover:shadow-xl transform hover:scale-105 transition-all duration-300" 
              to="/apply"
            >
              <span>Apply Now</span>
              <Rocket className="w-3.5 h-3.5 ml-2" />
            </Link>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#000000] hover:text-[#4280F4] transition-colors duration-200 z-10 bg-white rounded-xl border border-[#D9D9D9] shadow-sm"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden fixed inset-0 z-[40] pt-24 px-4 bg-white/98 backdrop-blur-3xl"
          >
            <div className="max-w-7xl mx-auto space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              {navLinks.map((link) => (
                <div key={link.name} className="space-y-1">
                  {link.dropdown ? (
                     <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9D9D9] overflow-hidden">
                        <div className="px-5 py-4 text-[#000000] font-bold border-b border-[#D9D9D9] flex items-center justify-between">
                            {link.name}
                            <ChevronDown className="w-4 h-4 opacity-40" />
                        </div>
                        <div className="p-2 space-y-0.5">
                          {link.dropdown.map(item => (
                             <Link 
                               key={item.name} 
                               className="flex items-center px-4 py-3 text-[#000000] hover:text-[#4280F4] hover:bg-[#4280F4]/5 transition-all duration-200 rounded-xl font-medium" 
                               to={item.href}
                               onClick={() => setIsMobileMenuOpen(false)}
                             >
                                <item.icon className="w-4 h-4 mr-3 opacity-40" />
                                <span>{item.name}</span>
                             </Link>
                          ))}
                        </div>
                     </div>
                  ) : (
                    <Link 
                        className={`block px-5 py-5 rounded-2xl font-bold transition-all duration-200 ${pathname === link.href ? 'bg-[#4280F4] text-white shadow-lg' : 'text-[#000000] bg-white border border-[#D9D9D9]'}`} 
                        to={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 px-4">
                <Link 
                    className="w-full flex items-center justify-center py-4 text-lg font-bold text-white bg-[#4280F4] hover:bg-[#2563EB] rounded-2xl shadow-xl transition-all duration-300" 
                    to="/apply"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    Apply Now
                    <Rocket className="w-5 h-5 ml-2" />
                </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

