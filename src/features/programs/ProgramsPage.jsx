import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, Zap, Mountain, CircleCheckBig, ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';

const ProgramsPage = () => {
  const programs = [
    {
      title: "Axibator Ignite",
      duration: "8 Weeks",
      label: "Builder Credits Available",
      desc: "Our high-intensity idea validation bootcamp for first-time Founders. Transition from 'thinking' to 'building' with structured sprints.",
      points: [
        "Rapid prototyping tools & credits",
        "Problem-Solution fit validation",
        "Customer discovery workshops",
        "Zero-jargon business foundations"
      ],
      icon: Zap,
      color: "from-[#F39C12] to-[#FCD76A]",
      textColor: "text-[#F39C12]",
      cohort: "Next Cohort: Aug 15",
      type: "Idea Validation"
    },
    {
      title: "Core Incubation",
      duration: "12 Weeks",
      label: "Full builder support + grants",
      desc: "Our flagship growth journey for validated MVPs. Focus on product-market fit, distribution, and sustainable business models.",
      points: [
          "Weekly 1:1 builder feedback",
          "Distribution network access",
          "Founder-led skill labs",
          "Grants up to ₹2.5L based on progress"
      ],
      icon: Rocket,
      color: "from-[#015352] to-[#16A085]",
      textColor: "text-[#015352]",
      cohort: "Rolling Applications",
      type: "Flagship Growth"
    },
    {
      title: "Village Innovation Labs",
      duration: "4-8 Weeks",
      label: "Accommodation + stipend",
      desc: "An immersive residency program for Founders building specifically for rural Bharat and local communities.",
      points: [
          "On-ground rural immersion",
          "Localized market research hubs",
          "Direct access to village cooperatives",
          "Residency stipend for food/travel"
      ],
      icon: Mountain,
      color: "from-[#16A085] to-[#015352]",
      textColor: "text-[#16A085]",
      cohort: "Next Cohort: Sep 1",
      type: "Rural Residency"
    },
    {
        title: "Founders' Apprentice",
        duration: "Flexible",
        label: "Direct Mentorship",
        desc: "A hands-on track for student founders to shadow and build alongside experienced entrepreneurs within our network.",
        points: [
            "Active project participation",
            "Skill-based task immersion",
            "Direct mentor shadowing",
            "Path to startup leadership"
        ],
        icon: Target,
        color: "from-[#2C3E50] to-[#015352]",
        textColor: "text-[#2C3E50]",
        cohort: "Self-Paced Track",
        type: "Apprenticeship"
      }
  ];

  return (
    <div className="pt-24 lg:pt-32 min-h-screen bg-[#F8F9F9] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(1,83,82,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#015352]/10 text-[#015352] text-sm font-bold mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>Structured Sprints</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-[#015352] via-[#16A085] to-[#015352] bg-clip-text text-transparent mb-8"
          >
            Programs Built for <br /> Bharat's Builders
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg lg:text-xl text-[#2C3E50]/70 max-w-3xl mx-auto leading-relaxed font-semibold"
          >
            "No jargon. No hierarchy. Just structured action to help you launch, grow, and scale."
          </motion.p>
        </div>

        {/* Programs Listing */}
        <div className="space-y-12 mb-24">
          {programs.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-[#16A085]/20 shadow-2xl overflow-hidden group flex flex-col lg:flex-row hover:shadow-[#16A085]/10 transition-shadow duration-500"
            >
              <div className={`lg:w-1/3 bg-gradient-to-br ${p.color} p-12 flex flex-col justify-between text-white relative`}>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
                <div className="relative z-10">
                   <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20 shadow-xl">
                      <p.icon className="w-8 h-8 text-white" />
                   </div>
                   <div className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase mb-4 tracking-tighter">
                      {p.type}
                   </div>
                   <h2 className="text-3xl lg:text-4xl font-black mb-4 leading-tight">{p.title}</h2>
                   <p className="text-white/80 font-medium italic">"{p.cohort}"</p>
                </div>
                <div className="relative z-10 mt-8 space-y-4">
                    <div className="flex items-center text-sm font-bold">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>Duration: {p.duration}</span>
                    </div>
                </div>
              </div>

              <div className="flex-1 p-8 lg:p-12">
                 <div className={`inline-block px-4 py-2 rounded-full font-black text-sm mb-6 ${p.textColor} bg-[#16A085]/5 shadow-sm`}>
                    {p.label}
                 </div>
                 <p className="text-xl text-[#2C3E50]/90 leading-relaxed mb-8 font-medium italic">
                    {p.desc}
                 </p>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {p.points.map((point, idx) => (
                        <div key={idx} className="flex items-start bg-[#F8F9F9] p-4 rounded-2xl border border-[#16A085]/5 shadow-sm group-hover:bg-white transition-colors">
                           <CircleCheckBig className="w-5 h-5 text-[#16A085] mr-4 flex-shrink-0 mt-0.5" />
                           <span className="text-sm font-bold text-[#2C3E50]/80">{point}</span>
                        </div>
                    ))}
                 </div>

                 <div className="flex flex-col sm:flex-row gap-6">
                    <a className="group btn-primary !px-10 !py-4 text-base" href="/apply/">
                       <Rocket className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                       <span className="mr-2">Apply to Program</span>
                       <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                    <button className="group btn-outline !px-10 !py-4 text-base">
                       <Sparkles className="w-5 h-5 mr-2" />
                       <span>Download Curriculum</span>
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

export default ProgramsPage;
