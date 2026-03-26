import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Users, Send, Camera, Heart, ChevronUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    Programs: [
      { name: 'Ignite Cohort', href: '/programs/ignite/' },
      { name: 'Core Incubation', href: '/programs/core/' },
      { name: 'Village Innovation Labs', href: '/programs/village-labs/' },
      { name: 'Foundership Tracks', href: '/programs/foundership/' },
      { name: 'Founder Apprentice', href: '/programs/apprentice/' },
    ],
    Community: [
      { name: 'Startups', href: '/startups/' },
      { name: 'WhatsApp Groups', href: '/community/' },
      { name: 'Alumni Network', href: '/community/#alumni' },
      { name: 'Local Chapters', href: '/community/#chapters' },
      { name: 'Events', href: '/events/' },
    ],
    Resources: [
      { name: 'WissionOS Toolkit', href: '/resources-page/' },
      { name: 'Founder Library', href: '/resources-page/#library' },
      { name: 'Downloadables', href: '/resources-page/#downloads' },
      { name: 'Media & Press', href: '/media/' },
    ],
    Company: [
      { name: 'About', href: '/about/' },
      { name: 'Work With Us', href: '/careers/' },
      { name: 'Apply Now', href: '/apply/' },
      { name: 'Contact', href: '/contact/' },
    ]
  };

  return (
    <footer className="relative bg-[#000000] overflow-hidden pt-16 lg:py-20 z-10 border-t border-white/10">
      {/* Subtle blue glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-[#4280F4]/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <a className="flex items-center space-x-3 group mb-8" href="/">
                <div className="w-11 h-11 bg-[#4280F4] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-[#4280F4]/40 group-hover:scale-105 transition-all duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-2xl lg:text-3xl font-black text-white tracking-tight">Axibator</span>
              </a>
              <p className="text-base text-white/50 leading-relaxed mb-8 max-w-md">
                Building first-mile infrastructure for grassroots founders. Action-first support for builders who don't wait for permission to start.
              </p>
              
              <div className="space-y-3 mb-8">
                {[
                  { icon: Mail, text: 'connect@axibator.com' },
                  { icon: Phone, text: '+91 891 234 5678' },
                  { icon: MapPin, text: 'Hitech City, Hyderabad - India' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center text-white/60">
                    <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#4280F4]" />
                    </div>
                    <span className="text-sm font-medium">{text}</span>
                  </div>
                ))}
              </div>

              <div className="flex space-x-3">
                {[ 
                  { icon: MessageCircle, href: "https://wa.me/", label: "WhatsApp" },
                  { icon: Users, href: "https://linkedin.com/", label: "LinkedIn" },
                  { icon: Send, href: "https://twitter.com/", label: "Twitter" },
                  { icon: Camera, href: "https://instagram.com/", label: "Instagram" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center transition-all duration-300 hover:bg-[#4280F4] hover:border-[#4280F4] hover:scale-110"
                  >
                    <social.icon className="w-4 h-4 text-white/60 hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([title, links], idx) => (
            <div key={title} className="lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * (idx + 1) }}
              >
                <h3 className="text-sm font-black text-white uppercase tracking-widest mb-5">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a 
                        className="text-white/50 hover:text-white transition-colors duration-200 flex items-center group text-sm font-medium" 
                        href={link.href}
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-8">
           <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
             <p className="text-white/40 text-sm text-center lg:text-left">
               © 2025 Axibator. All rights reserved. Built with{' '}
               <Heart className="w-3.5 h-3.5 text-[#4280F4] inline mx-1 fill-[#4280F4]" />{' '}
               by and for grassroots founders.
             </p>
             <div className="flex items-center space-x-6">
                <a className="text-[#4280F4] hover:text-white font-semibold text-sm transition-colors duration-200 flex items-center group" href="/apply/">
                  <span>Join Axibator</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform duration-200" />
                </a>
                <a className="text-white/40 hover:text-white transition-colors duration-200 font-medium text-sm" href="/privacy/">Privacy</a>
                <a className="text-white/40 hover:text-white transition-colors duration-200 font-medium text-sm" href="/terms/">Terms</a>
                <button 
                  onClick={scrollToTop}
                  className="w-9 h-9 bg-[#4280F4] hover:bg-[#2563EB] text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
             </div>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
