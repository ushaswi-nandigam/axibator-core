import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Hammer, ChevronDown, Menu, X, Rocket, Sparkles, Target, Zap, Mountain, Users, MessageSquare, BookOpen, Download, Globe, GraduationCap } from 'lucide-react';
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
        <div className={`relative flex justify-between items-center px-4 lg:px-8 h-16 lg:h-20 transition-all duration-500 rounded-3xl lg:rounded-[2.5rem] border ${isScrolled ? 'bg-white/80 backdrop-blur-2xl border-[#16A085]/20 shadow-2xl' : 'bg-white/30 backdrop-blur-md border-white/20'}`}>
          {/* Logo */}
          <Link className="flex items-center space-x-3 group z-10" to="/">
            <div className={`w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-[#015352] to-[#16A085] rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-12`}>
              <Hammer className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <span className="text-xl lg:text-2xl font-black bg-gradient-to-r from-[#015352] to-[#16A085] bg-clip-text text-transparent tracking-tight">Axibator</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link 
                  to={link.href}
                  className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${pathname === link.href ? 'text-[#015352] bg-[#16A085]/10' : 'text-[#2C3E50] hover:text-[#16A085] hover:bg-[#16A085]/5'}`}
                >
                  <span>{link.name}</span>
                  {link.dropdown && <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180 opacity-50" />}
                </Link>

                {link.dropdown && (
                  <div className="absolute top-[calc(100%+0.5rem)] left-1/2 -translate-x-1/2 w-80 bg-white/95 backdrop-blur-3xl border border-[#16A085]/30 rounded-[2rem] shadow-[0_20px_50px_rgba(1,83,82,0.15)] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 translate-y-4 transition-all duration-300 overflow-hidden">
                    <div className="p-4 grid gap-1">
                      {link.dropdown.map((item) => (
                        <Link 
                          key={item.name} 
                          to={item.href}
                          className="flex items-center p-3 rounded-2xl text-[#2C3E50] hover:bg-[#16A085]/10 transition-all duration-200 group/item"
                        >
                          <div className="w-10 h-10 bg-[#16A085]/5 rounded-xl flex items-center justify-center mr-4 group-hover/item:bg-white group-hover/item:shadow-md transition-all">
                             <item.icon className="w-5 h-5 text-[#16A085]" />
                          </div>
                          <div className="text-left">
                             <div className="text-sm font-black group-hover:text-[#015352]">{item.name}</div>
                             <div className="text-[10px] font-bold text-[#2C3E50]/40 uppercase tracking-widest">{item.desc}</div>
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
          <div className="flex items-center space-x-4">
            <Link className="relative inline-flex items-center px-5 py-2.5 lg:px-8 lg:py-3.5 text-sm lg:text-base font-black text-white bg-gradient-to-r from-[#015352] to-[#16A085] rounded-xl lg:rounded-2xl shadow-xl lg:shadow-2xl hover:shadow-[#16A085]/40 transform hover:scale-105 transition-all duration-300 group overflow-hidden" to="/apply">
              <div className="absolute inset-0 bg-gradient-to-r from-[#16A085] to-[#015352] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-50" />
              <span className="relative z-10">Apply Now</span>
              <Rocket className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
            </Link>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#2C3E50] hover:text-[#16A085] transition-colors duration-200 z-10 bg-white/50 backdrop-blur-xl rounded-xl border border-[#16A085]/20 shadow-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-0 z-[40] pt-24 px-4 bg-[#F8F9F9]/95 backdrop-blur-3xl"
          >
            <div className="max-w-7xl mx-auto space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              {navLinks.map((link) => (
                <div key={link.name} className="space-y-1">
                  {link.dropdown ? (
                     <div className="bg-white/50 rounded-2xl border border-[#16A085]/10 overflow-hidden">
                        <div className="px-5 py-4 text-[#015352] font-black border-b border-[#16A085]/5 flex items-center justify-between">
                            {link.name}
                            <ChevronDown className="w-4 h-4 opacity-50" />
                        </div>
                        <div className="p-2 space-y-1">
                          {link.dropdown.map(item => (
                             <Link 
                               key={item.name} 
                               className="flex items-center px-4 py-3 text-[#2C3E50] hover:text-[#16A085] hover:bg-[#16A085]/10 transition-all duration-200 rounded-xl font-bold" 
                               to={item.href}
                               onClick={() => setIsMobileMenuOpen(false)}
                             >
                                <item.icon className="w-4 h-4 mr-3 opacity-50" />
                                <span>{item.name}</span>
                             </Link>
                          ))}
                        </div>
                     </div>
                  ) : (
                    <Link 
                        className={`block px-5 py-5 rounded-2xl font-black transition-all duration-300 ${pathname === link.href ? 'bg-[#015352] text-white shadow-xl' : 'text-[#2C3E50] bg-white/50 border border-[#16A085]/10'}`} 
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
                    className="w-full btn-primary !py-5 text-xl rounded-[2rem]" 
                    to="/apply"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    Apply Now
                </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

