import React from 'react';
import { Hammer, Mail, Phone, MapPin, MessageCircle, Users, Send, Camera, Heart, ChevronUp, ArrowRight } from 'lucide-react';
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
    <footer className="relative bg-[#F8F9F9] overflow-hidden pt-16 lg:py-20 z-10 border-t border-[#16A085]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <a className="flex items-center space-x-3 group mb-8" href="/">
                <div className="w-12 h-12 bg-gradient-to-br from-[#015352] to-[#16A085] rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Hammer className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#015352] to-[#16A085] bg-clip-text text-transparent">Axibator</span>
              </a>
              <p className="text-lg text-[#2C3E50] leading-relaxed mb-8 max-w-md">
                Building first-mile infrastructure for grassroots founders. Action-first support for builders who don't wait for permission to start.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-[#2C3E50]">
                  <div className="w-10 h-10 bg-[#16A085]/10 rounded-xl flex items-center justify-center mr-4"><Mail className="w-5 h-5 text-[#16A085]" /></div>
                  <span className="font-medium">connect@axibator.com</span>
                </div>
                <div className="flex items-center text-[#2C3E50]">
                  <div className="w-10 h-10 bg-[#16A085]/10 rounded-xl flex items-center justify-center mr-4"><Phone className="w-5 h-5 text-[#16A085]" /></div>
                  <span className="font-medium">+91 891 234 5678</span>
                </div>
                <div className="flex items-center text-[#2C3E50]">
                  <div className="w-10 h-10 bg-[#16A085]/10 rounded-xl flex items-center justify-center mr-4"><MapPin className="w-5 h-5 text-[#16A085]" /></div>
                  <span className="font-medium">Hitech City, Hyderabad - India</span>
                </div>
              </div>

              <div className="flex space-x-4">
                {[ 
                  { icon: MessageCircle, href: "https://wa.me/" },
                  { icon: Users, href: "https://linkedin.com/" },
                  { icon: Send, href: "https://twitter.com/" },
                  { icon: Camera, href: "https://instagram.com/" }
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center transition-all duration-300 border border-[#16A085]/20 hover:text-[#16A085] hover:bg-[#16A085]/10 transform hover:scale-110">
                    <social.icon className="w-5 h-5" />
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
                <h3 className="text-xl font-bold text-[#2C3E50] mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a className="text-[#2C3E50] hover:text-[#16A085] transition-colors duration-200 flex items-center group font-medium" href={link.href}>
                        <span>{link.name}</span>
                        <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#16A085]/10 py-8">
           <div className="flex flex-col lg:row items-center justify-between space-y-4 lg:space-y-0">
             <p className="text-[#2C3E50] text-center lg:text-left">
               © 2025 Axibator. All rights reserved. Built with <Heart className="w-4 h-4 text-[#16A085] inline mx-1 fill-[#16A085]" /> by and for grassroots founders.
             </p>
             <div className="flex items-center space-x-6">
                <a className="text-[#16A085] hover:text-[#015352] font-semibold transition-colors duration-200 flex items-center group" href="/apply/">
                  <span>Join Axibator</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
                <a className="text-[#2C3E50] hover:text-[#16A085] transition-colors duration-200 font-medium" href="/privacy/">Privacy</a>
                <a className="text-[#2C3E50] hover:text-[#16A085] transition-colors duration-200 font-medium" href="/terms/">Terms</a>
                <button 
                  onClick={scrollToTop}
                  className="w-10 h-10 bg-gradient-to-br from-[#015352] to-[#16A085] hover:from-[#16A085] hover:to-[#015352] text-white rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg"
                >
                  <ChevronUp className="w-5 h-5" />
                </button>
             </div>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
