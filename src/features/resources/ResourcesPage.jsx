import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Download, Wrench, Sparkles, FileText, ArrowRight, ExternalLink } from 'lucide-react';

const ResourcesPage = () => {
  const sections = [
    {
      title: "WissionOS Toolkit",
      desc: "Our proprietary framework for building startups in Bharat. From zero to MVP with lean operations.",
      icon: Wrench,
      items: [
        { name: "Lean Canvas for Rural Founders", type: "Framework" },
        { name: "Grassroots Distribution Model", type: "Tool" },
        { name: "Tier 2/3 Market Sizing Lab", type: "Template" }
      ],
      color: "from-[#000000] to-[#4280F4]"
    },
    {
      title: "Founder Library",
      desc: "Curated reading lists, case studies of successful Indian startups, and deep-dives into frugal innovation.",
      icon: BookOpen,
      items: [
        { name: "The Frugal Innovator's Guide", type: "Guide" },
        { name: "Building for the Next Billion", type: "Case Study" },
        { name: "Unit Economics in Low-Margin Markets", type: "Article" }
      ],
      color: "from-[#4280F4] to-[#93B4F8]"
    },
    {
      title: "Downloadables",
      desc: "Ready-to-use templates for legal, finance, and product management tailored for Indian regulations.",
      icon: Download,
      items: [
        { name: "Startup Incorporation Checklist", type: "Checklist" },
        { name: "Founders' Agreement Template", type: "Legal" },
        { name: "Financial Projection Tool", type: "Finance" }
      ],
      color: "from-[#4280F4] to-[#000000]"
    }
  ];

  return (
    <div className="pt-24 lg:pt-32 min-h-screen bg-[#FFFFFF] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(1,83,82,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4280F4]/10 text-[#000000] text-sm font-bold mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>Builder OS</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-[#000000] via-[#4280F4] to-[#000000] bg-clip-text text-transparent mb-8"
          >
            Resources for the <br /> Modern Founder
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg lg:text-xl text-[#000000]/70 max-w-3xl mx-auto leading-relaxed font-semibold italic"
          >
           "Unlock the tools, templates, and knowledge systems needed to build at speed."
          </motion.p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {sections.map((section, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-2xl rounded-3xl border border-[#4280F4]/20 shadow-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${section.color}`}></div>
              <div className="p-8">
                <div className="w-14 h-14 bg-[#4280F4]/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:rotate-12 transition-transform duration-500">
                  <section.icon className="w-7 h-7 text-[#4280F4]" />
                </div>
                <h2 className="text-2xl font-bold text-[#000000] mb-4">{section.title}</h2>
                <p className="text-[#000000]/70 text-sm mb-8 leading-relaxed font-medium">
                  {section.desc}
                </p>
                
                <div className="space-y-4 mb-8">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-[#FFFFFF] rounded-xl border border-[#4280F4]/5 group/item cursor-pointer hover:bg-white transition-colors">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-[#4280F4] mr-3" />
                        <span className="text-sm font-bold text-[#000000]/80 group-hover/item:text-[#000000]">{item.name}</span>
                      </div>
                      <span className="text-[10px] font-black uppercase text-[#4280F4]/50 px-2 py-0.5 border border-[#4280F4]/10 rounded-md">{item.type}</span>
                    </div>
                  ))}
                </div>

                <button className="group inline-flex items-center justify-center w-full px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#000000] to-[#4280F4] rounded-xl hover:shadow-lg transition-all duration-300">
                  <span>Explore Section</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Support Section */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#000000] to-[#4280F4] rounded-[2.5rem] p-8 lg:p-12 mb-24 relative overflow-hidden shadow-2xl"
        >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-white">
                <div className="text-center lg:text-left">
                    <h2 className="text-3xl lg:text-4xl font-black mb-4">Can't find what you need?</h2>
                    <p className="text-white/80 text-lg font-medium">Our builder squad is here to point you in the right direction.</p>
                </div>
                <a className="group inline-flex items-center justify-center px-10 py-5 bg-white text-[#000000] rounded-2xl font-black text-xl shadow-xl hover:scale-105 transition-all" href="/contact/">
                    <span>Ask a Builder</span>
                    <ExternalLink className="w-6 h-6 ml-3 group-hover:rotate-12 transition-transform" />
                </a>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResourcesPage;
