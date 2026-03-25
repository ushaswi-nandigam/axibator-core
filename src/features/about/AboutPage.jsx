import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Users, Sparkles, Rocket, Hammer, MessageSquare, Handshake } from 'lucide-react';

const AboutPage = () => {
  const missionParts = [
    { title: "No Hierarchy", desc: "We believe founders are forged in action, not boardrooms.", icon: Hammer },
    { title: "Grassroots First", desc: "Scaling solutions for Tier 2/3 cities and deep rural markets.", icon: Target },
    { title: "Execution Only", desc: "No pitch decks needed to join. Just clarity and progress.", icon: Rocket },
  ];

  const principles = [
    { name: "Pivots are Progress", icon: Sparkles, color: "from-[#F39C12] to-[#FCD76A]" },
    { name: "Radical Transparency", icon: MessageSquare, color: "from-[#16A085] to-[#015352]" },
    { name: "Collaborative Sprints", icon: Handshake, color: "from-[#015352] to-[#16A085]" },
  ];

  return (
    <div className="pt-24 lg:pt-32 min-h-screen bg-[#F8F9F9] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(22,160,133,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16A085]/10 text-[#015352] text-sm font-bold mb-6"
          >
            <Heart className="w-4 h-4 ml-1" />
            <span>Built by Founders</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-[#015352] via-[#16A085] to-[#015352] bg-clip-text text-transparent mb-8"
          >
            Our Mission: Bharat's <br /> Foundation for Founders
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg lg:text-xl text-[#2C3E50]/80 max-w-3xl mx-auto leading-relaxed font-semibold italic"
          >
            "We are more than a program — we are the first-mile infrastructure for those who dare to build for the real India."
          </motion.p>
        </div>

        {/* Vision Stats/Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 md:mb-32">
          {missionParts.map((part, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-2xl rounded-3xl p-8 border border-[#16A085]/20 shadow-2xl flex flex-col items-center text-center group hover:scale-[1.05] transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#015352] to-[#16A085] rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:rotate-12 transition-transform">
                <part.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2C3E50] mb-4">{part.title}</h3>
              <p className="text-[#2C3E50]/70 leading-relaxed font-semibold italic">"{part.desc}"</p>
            </motion.div>
          ))}
        </div>

        {/* Narrative Section - Founder's Journey */}
        <div className="bg-white/90 backdrop-blur-3xl rounded-[3rem] p-12 lg:p-20 relative overflow-hidden border border-[#16A085]/20 shadow-2xl mb-24">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#16A085]/10 blur-[120px] rounded-full" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                   <h2 className="text-3xl lg:text-4xl font-black text-[#015352] mb-8 leading-tight">The Origin Story of <br /> Axibator Journey</h2>
                   <div className="space-y-6 text-[#2C3E50]/80 text-lg leading-relaxed font-medium">
                      <p>
                        Axibator was born out of a simple observation: India's startup ecosystem is heavily skewed towards Tier-1 city elitism, requiring pitch decks and perfect English even before a product is built.
                      </p>
                      <p>
                        We saw student founders in campuses and youth in villages building incredible localized solutions but lacking the direction, systems, and ecosystem to scale them beyond their immediate vicinity.
                      </p>
                      <p className="border-l-4 border-[#16A085] pl-6 italic text-[#015352] font-black">
                        "Founded in Bharat, for the world."
                      </p>
                   </div>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-[#015352]/20 blur-3xl scale-125" />
                    <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-10 bg-white dark:bg-[#015352] rounded-[2rem] p-8 shadow-2xl border border-[#16A085]/30 group hover:rotate-2 transition-transform hover:scale-105 duration-500"
                    >
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-16 h-16 bg-gradient-to-r from-[#16A085] to-[#015352] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-[#2C3E50] group-hover:text-[#015352]">Founder Tribe</h4>
                                <p className="text-sm font-semibold text-[#16A085]">500+ Strong Community</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                           {principles.map((pr, i) => (
                               <div key={i} className="flex items-center p-4 bg-[#F8F9F9] rounded-xl border border-[#16A085]/10 group/item hover:bg-white transition-colors">
                                  <div className={`w-8 h-8 bg-gradient-to-br ${pr.color} rounded-lg flex items-center justify-center mr-4 shadow-sm group-hover/item:scale-110 transition-transform`}>
                                     <pr.icon className="w-4 h-4 text-white" />
                                  </div>
                                  <span className="text-sm font-black text-[#2C3E50]/70 group-hover/item:text-[#015352]">{pr.name}</span>
                               </div>
                           ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
