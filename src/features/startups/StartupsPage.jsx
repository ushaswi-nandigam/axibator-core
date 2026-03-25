import React from 'react';
import { motion } from 'framer-motion';
import { Hammer, Users, MessageSquare, MapPin, Target, Sparkles, Filter, ChevronRight } from 'lucide-react';

const StartupsPage = () => {
  const stats = [
    { value: "50+", label: "Real Problems", icon: Hammer },
    { value: "150+", label: "Early Adopters", icon: Users },
    { value: "24/7", label: "Builder Support", icon: MessageSquare },
  ];

  const startups = [
    {
      id: 1,
      name: "AgriFlow",
      tag: "Scalability",
      founderType: "Founders' Apprentice",
      desc: "Agricultural marketplace connecting farmers directly to urban consumers, cutting out intermediaries.",
      goal: "Enable real-time pricing and logistics for rural farmers.",
      location: "Vijayawada, AP",
      color: "from-[#F39C12] to-[#FCD76A]"
    },
    {
      id: 2,
      name: "PureVillage",
      tag: "Social Impact",
      founderType: "Ignite Cohort",
      desc: "Low-cost water purification systems for village communities built with local materials.",
      goal: "Provide safe drinking water to 500+ households by 2026.",
      location: "Warangal, TS",
      color: "from-[#16A085] to-[#015352]"
    },
    {
      id: 3,
      name: "EduGrip",
      tag: "Community Building",
      founderType: "Core Incubation",
      desc: "Digital literacy platform for rural women entrepreneurs to learn e-commerce and local logistics.",
      goal: "Onboard 200+ rural women onto global marketplaces.",
      location: "Guntur, AP",
      color: "from-[#015352] to-[#16A085]"
    },
    {
        id: 4,
        name: "EcoHustle",
        tag: "Sustainability",
        founderType: "Ignite Cohort",
        desc: "Waste-to-craft platform for rural youth to create and sell premium sustainable home decor from farm waste.",
        goal: "Reduce local landfill waste by 30% through circular economy.",
        location: "Visakhapatnam, AP",
        color: "from-[#F39C12] to-[#FCD76A]"
      },
      {
        id: 5,
        name: "HealthTrack Rural",
        tag: "HealthTech",
        founderType: "Village Innovation Labs",
        desc: "Localized health monitoring system that connects rural patients with Tier-2 city specialists via community hubs.",
        goal: "Establish 10+ health pods in rural Andhra Pradesh.",
        location: "Kurnool, AP",
        color: "from-[#16A085] to-[#015352]"
      },
      {
        id: 6,
        name: "Handicraft Hub",
        tag: "Global Reach",
        founderType: "Core Incubation",
        desc: "E-commerce platform for localized artisans to reach global markets directly without middle-men.",
        goal: "Increase artisan income by 2.5x through global distribution.",
        location: "Nellore, AP",
        color: "from-[#015352] to-[#16A085]"
      }
  ];

  return (
    <div className="pt-24 lg:pt-32 min-h-screen bg-[#F8F9F9] relative overflow-hidden">
      {/* Background Decor from homepage style */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(22,160,133,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16A085]/10 text-[#015352] text-sm font-bold mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>Founders in Action</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-[#015352] via-[#16A085] to-[#015352] bg-clip-text text-transparent mb-8"
          >
            Showcasing the Next Wave <br /> of Bharat's Builders
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg lg:text-xl text-[#2C3E50]/70 max-w-3xl mx-auto leading-relaxed font-semibold italic"
          >
            "Solving real problems, with real founders, for the real India. No pitch decks, just progress."
          </motion.p>
        </div>

        {/* Impact Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 md:mb-24">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-2xl rounded-2xl p-6 border border-[#16A085]/20 shadow-xl flex items-center gap-6 group hover:scale-[1.02] transition-transform"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#015352] to-[#16A085] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-3xl font-black text-[#015352]">{stat.value}</div>
                <div className="text-[#2C3E50] font-bold text-sm tracking-wide">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filter Section Placeholder */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
            <h2 className="text-2xl font-bold text-[#2C3E50]">Incubated Startups</h2>
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-[#16A085]/20 text-sm font-bold text-[#2C3E50] hover:bg-[#16A085]/5 transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filter Portfolio</span>
                </button>
            </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {startups.map((startup, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/80 backdrop-blur-2xl rounded-3xl border border-[#16A085]/20 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group flex flex-col hover:scale-[1.02]"
            >
              <div className={`h-2 bg-gradient-to-r ${startup.color}`}></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-[#F8F9F9] rounded-xl border border-[#16A085]/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6 text-[#16A085]" />
                  </div>
                  <span className="px-3 py-1 bg-[#16A085]/10 text-[#015352] text-[10px] font-black uppercase tracking-widest rounded-full">{startup.tag}</span>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-[#2C3E50] mb-2 group-hover:text-[#015352] transition-colors">{startup.name}</h3>
                  <div className="text-[#16A085] text-xs font-bold mb-6 flex items-center">
                    <ChevronRight className="w-3 h-3 mr-1" />
                    {startup.founderType}
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#2C3E50]/40 mb-1">Problem / Focus</div>
                      <p className="text-[#2C3E50]/80 text-sm leading-relaxed">{startup.desc}</p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#2C3E50]/40 mb-1">Impact Goal</div>
                      <p className="text-[#015352] text-sm font-bold leading-relaxed">"{startup.goal}"</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#16A085]/10 flex items-center justify-between text-xs">
                  <div className="flex items-center text-[#2C3E50]/60 font-bold">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>{startup.location}</span>
                  </div>
                  <button className="text-[#16A085] font-black hover:translate-x-1 transition-transform inline-flex items-center">
                    View Portfolio <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StartupsPage;
