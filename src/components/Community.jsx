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
      color: "from-[#F39C12] to-[#FCD76A]",
      textColor: "text-[#F39C12]"
    },
    {
      title: "Core Incubation",
      duration: "12 Weeks",
      label: "Full builder support + grants",
      desc: "Our flagship build journey. Action-first, no-jargon learning for grassroots founders ready to ship.",
      points: ["Weekly build sprints", "Mentor squad access", "User feedback loops", "Launch preparation"],
      icon: Rocket,
      color: "from-[#015352] to-[#16A085]",
      textColor: "text-[#015352]"
    },
    {
      title: "Village Innovation",
      duration: "4-8 Weeks",
      label: "Accommodation + stipend",
      desc: "On-ground rural residencies for Founders solving real problems in Tier 2/3 cities and villages across India.",
      points: ["Rural immersion", "Community partnership", "Ground-up solutions", "Real impact measurement"],
      icon: Mountain,
      color: "from-[#16A085] to-[#015352]",
      textColor: "text-[#16A085]"
    }
  ];

  const founders = [
    { name: "Priya Nayak", location: "Vijayawada, AP", desc: "Building agricultural marketplace connecting farmers directly to urban consumers.", status: "Building MVP", stat: "150+ farmers" },
    { name: "Rakesh Gupta", location: "Warangal, TS", desc: "Rural innovator developing low-cost water purification system for village communities.", status: "Pilot Testing", stat: "5 villages" },
    { name: "Anjali Reddy", location: "Guntur, AP", desc: "Building digital literacy platform for rural women entrepreneurs.", status: "User Testing", stat: "200+ women" }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-16 md:py-24 relative z-10 overflow-hidden">
      {/* Key Offerings Snapshot */}
      <section id="programs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-[#015352] to-[#16A085] bg-clip-text text-transparent">Key Offerings Snapshot</h2>
          <p className="text-base sm:text-lg text-[#2C3E50] max-w-2xl mx-auto">Action-first programs designed for grassroots Founders at every stage.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offerings.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-2xl rounded-2xl p-8 border border-[#16A085]/20 shadow-2xl flex flex-col h-full group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="flex items-center justify-between mb-8">
                <div className={`w-14 h-14 bg-gradient-to-br ${p.color} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-500`}>
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${p.textColor}`}>{p.duration}</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#2C3E50]/40 font-bold">Duration</div>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#2C3E50] mb-4 group-hover:text-[#015352] transition-colors">{p.title}</h3>
                <p className="text-[#2C3E50]/80 leading-relaxed mb-6 text-sm">{p.desc}</p>
                <div className="mb-8">
                  <div className={`text-sm font-bold mb-4 ${p.textColor} bg-[#16A085]/5 px-3 py-1 rounded-full inline-block`}>{p.label}</div>
                  <div className="space-y-3">
                    {p.points.map((point, idx) => (
                      <div key={idx} className="flex items-center text-sm text-[#2C3E50]/80">
                        <CircleCheckBig className="w-4 h-4 text-[#16A085] mr-3 flex-shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <a className="group inline-flex items-center justify-center w-full px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#015352] to-[#16A085] rounded-xl hover:shadow-lg transition-all duration-300" href="/programs/">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Founders */}
      <section id="founders" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-[#16A085] to-[#015352] bg-clip-text text-transparent">Featured Founders</h2>
          <p className="text-base sm:text-lg text-[#2C3E50] max-w-2xl mx-auto">Meet the minds building the future of India.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {founders.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-2xl rounded-2xl p-10 border border-[#16A085]/20 shadow-2xl group hover:bg-[#015352]/[0.02] transition-colors"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-[#015352]/20 blur-2xl rounded-full scale-150 transform group-hover:scale-110 transition-transform duration-700"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-[#16A085] to-[#015352] rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-1">{f.name}</h3>
                <div className="flex items-center gap-1.5 text-[#16A085] font-semibold text-sm mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{f.location}</span>
                </div>
                <p className="text-[#2C3E50]/70 leading-relaxed mb-8 text-sm italic">"{f.desc}"</p>
                <div className="grid grid-cols-2 gap-4 w-full pt-6 border-t border-[#015352]/10">
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-[#2C3E50]/40 mb-1">Status</div>
                    <div className="text-xs font-bold text-[#015352]">{f.status}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-[#2C3E50]/40 mb-1">Impact</div>
                    <div className="text-xs font-bold text-[#16A085]">{f.stat}</div>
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

