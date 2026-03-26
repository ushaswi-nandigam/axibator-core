import React from 'react';
import { Zap, Rocket, Mountain, CircleCheckBig, ArrowRight, Users, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Community = () => {
  const offerings = [
    {
      title: "Axibator Ignite",
      duration: "8 Weeks",
      label: "Builder Credits Available",
      desc: "Idea validation bootcamp for first-time Founders. No pitch decks, just progress. Turn your idea into a testable MVP.",
      points: ["Idea validation sprint", "Customer interview training", "MVP wireframing", "Market testing tools"],
      icon: Zap,
      accentColor: "#4280F4",
      dark: false,
    },
    {
      title: "Core Incubation",
      duration: "12 Weeks",
      label: "Full builder support + grants",
      desc: "Our flagship build journey. Action-first, no-jargon learning for grassroots founders ready to ship.",
      points: ["Weekly build sprints", "Mentor squad access", "User feedback loops", "Launch preparation"],
      icon: Rocket,
      accentColor: "#FFFFFF",
      dark: true,
    },
    {
      title: "Village Innovation",
      duration: "4-8 Weeks",
      label: "Accommodation + stipend",
      desc: "On-ground rural residencies for Founders solving real problems in Tier 2/3 cities and villages across India.",
      points: ["Rural immersion", "Community partnership", "Ground-up solutions", "Real impact measurement"],
      icon: Mountain,
      accentColor: "#4280F4",
      dark: false,
    }
  ];

  const founders = [
    { name: "Priya Nayak", location: "Vijayawada, AP", desc: "Building agricultural marketplace connecting farmers directly to urban consumers.", status: "Building MVP", stat: "150+ farmers" },
    { name: "Rakesh Gupta", location: "Warangal, TS", desc: "Rural innovator developing low-cost water purification system for village communities.", status: "Pilot Testing", stat: "5 villages" },
    { name: "Anjali Reddy", location: "Guntur, AP", desc: "Building digital literacy platform for rural women entrepreneurs.", status: "User Testing", stat: "200+ women" }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-16 md:py-24 relative z-10 overflow-hidden bg-white">
      {/* Key Offerings Snapshot */}
      <section id="programs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/8 border border-[#4280F4]/20 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-4">
            Programs
          </div>
          <h2 className="text-3xl lg:text-4xl font-black mb-4 text-[#000000]">Key Offerings Snapshot</h2>
          <p className="text-base sm:text-lg text-[#000000]/60 max-w-2xl mx-auto">Action-first programs designed for grassroots Founders at every stage.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {offerings.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative rounded-2xl p-8 flex flex-col h-full border transition-all duration-300 hover:translate-y-[-4px] ${
                p.dark 
                  ? 'bg-[#000000] border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)]' 
                  : 'bg-white border-[#D9D9D9] shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(66,128,244,0.12)] hover:border-[#4280F4]/30'
              }`}
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-8 right-8 h-0.5 bg-[#4280F4] rounded-full" />

              <div className="flex items-center justify-between mb-8 mt-2">
                <div className={`w-13 h-13 rounded-xl flex items-center justify-center shadow-sm ${p.dark ? 'bg-[#4280F4]' : 'bg-[#4280F4]'}`}>
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${p.dark ? 'text-[#4280F4]' : 'text-[#4280F4]'}`}>{p.duration}</div>
                  <div className={`text-[10px] uppercase tracking-widest font-bold ${p.dark ? 'text-white/30' : 'text-[#000000]/30'}`}>Duration</div>
                </div>
              </div>

              <div className="flex-1">
                <h3 className={`text-xl font-black mb-3 ${p.dark ? 'text-white' : 'text-[#000000]'}`}>{p.title}</h3>
                <p className={`leading-relaxed mb-5 text-sm ${p.dark ? 'text-white/60' : 'text-[#000000]/60'}`}>{p.desc}</p>
                <div className="mb-8">
                  <div className={`text-xs font-bold mb-4 inline-block px-3 py-1.5 rounded-full ${p.dark ? 'bg-[#4280F4]/20 text-[#4280F4]' : 'bg-[#4280F4]/8 text-[#4280F4]'}`}>{p.label}</div>
                  <div className="space-y-2.5">
                    {p.points.map((point, idx) => (
                      <div key={idx} className={`flex items-center text-sm ${p.dark ? 'text-white/60' : 'text-[#000000]/60'}`}>
                        <CircleCheckBig className={`w-4 h-4 mr-2.5 flex-shrink-0 ${p.dark ? 'text-[#4280F4]' : 'text-[#4280F4]'}`} />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <a 
                className={`group/btn inline-flex items-center justify-center w-full px-6 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
                  p.dark 
                    ? 'bg-[#4280F4] text-white hover:bg-[#2563EB]' 
                    : 'bg-[#000000] text-white hover:bg-[#4280F4]'
                }`} 
                href="/programs/"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Founders */}
      <section id="founders" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/8 border border-[#4280F4]/20 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-4">
            Community
          </div>
          <h2 className="text-3xl lg:text-4xl font-black mb-4 text-[#000000]">Featured Founders</h2>
          <p className="text-base sm:text-lg text-[#000000]/60 max-w-2xl mx-auto">Meet the minds building the future of India.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {founders.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white border border-[#D9D9D9] rounded-2xl p-8 shadow-sm hover:shadow-[0_12px_40px_rgba(66,128,244,0.1)] hover:border-[#4280F4]/25 transition-all duration-300 hover:translate-y-[-3px]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-[#000000] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#4280F4] rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-[#000000] mb-1">{f.name}</h3>
                <div className="flex items-center gap-1.5 text-[#4280F4] font-semibold text-sm mb-5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{f.location}</span>
                </div>
                <p className="text-[#000000]/60 leading-relaxed mb-6 text-sm italic">"{f.desc}"</p>
                <div className="grid grid-cols-2 gap-4 w-full pt-5 border-t border-[#D9D9D9]">
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-[#000000]/30 mb-1">Status</div>
                    <div className="text-xs font-bold text-[#000000]">{f.status}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-[#000000]/30 mb-1">Impact</div>
                    <div className="text-xs font-bold text-[#4280F4]">{f.stat}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Community;

