import React from 'react';
import { Rocket, Target, Sprout, Hammer, Users, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Features = () => {
  const goals = [
    { title: "Launch 25+ MVPs by grassroots founders", status: "In Progress", icon: Rocket, delay: 0 },
    { title: "Distribute ₹5L+ in Builder Credits & grants", status: "Ready", icon: DollarSign, delay: 0.1 },
    { title: "Pilot 5+ rural innovation deployments", status: "Planning", icon: Sprout, delay: 0.2 },
    { title: "Prioritize action-first, no-jargon learning", status: "Active", icon: Target, delay: 0.3 },
  ];

  const stats = [
    { value: "25+", label: "MVPs Launching", icon: Hammer, color: "from-[#015352] to-[#16A085]" },
    { value: "500+", label: "Founders in Community", icon: Users, color: "from-[#16A085] to-[#015352]" },
    { value: "₹5L+", label: "Builder Credits Ready", icon: DollarSign, color: "from-[#F39C12] to-[#FCD76A]" },
    { value: "5+", label: "Rural Labs Piloting", icon: Sprout, color: "from-[#015352] to-[#F39C12]" },
  ];

  const corePrinciples = [
    "No pitch decks needed to join. Just progress.",
    "No perfect English required. Just clarity of intent.",
    "No startup surname. Just hustle.",
    "No hierarchy. Just squads."
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-16 md:py-24 relative z-10 overflow-hidden">
      {/* What is Axibator */}
      <section id="what-is-axibator?" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-2xl rounded-3xl p-8 lg:p-12 border border-[#16A085]/20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#16A085]/10 to-transparent"></div>
          <div className="relative z-10 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2C3E50] mb-6">What is Axibator?</h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg sm:text-xl text-[#2C3E50] leading-relaxed mb-6">
                <span className="font-bold text-[#16A085]">Axibator</span> = 
                <span className="text-[#015352] font-semibold"> Axis</span> (Direction) + 
                <span className="text-[#015352] font-semibold"> Incubator</span> (Nurture)
              </p>
              <p className="text-base sm:text-lg text-[#2C3E50] leading-relaxed">
                An execution-first launchpad to help India's next generation of founders launch and grow from day one. 
                We believe founders aren't born in boardrooms; they are forged in the act of building.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* North Star Goals */}
      <section id="north-star-goals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-[#015352] to-[#16A085] bg-clip-text text-transparent">North Star Goals</h2>
          <p className="text-base sm:text-lg text-[#2C3E50] max-w-2xl mx-auto">Our goals for year one are ambitious, but grounded in the reality of what Bharat needs today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {goals.map((goal, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: goal.delay }}
              className="group relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-[#16A085]/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#015352] to-[#16A085] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:rotate-6 transition-transform">
                  <goal.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#16A085] px-2 py-1 bg-[#16A085]/10 rounded-full">{goal.status}</span>
                  </div>
                  <p className="text-[#2C3E50] font-bold leading-relaxed">{goal.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-2xl rounded-3xl p-8 lg:p-12 border border-[#16A085]/20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#015352]/5 to-transparent"></div>
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2C3E50] text-center mb-12">Built for Founders Who Don't Wait</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {stats.map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-black text-[#015352] mb-1">{stat.value}</div>
                  <div className="text-[#2C3E50] font-semibold text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {corePrinciples.map((text, i) => (
                <div key={i} className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-[#16A085]/10 text-center flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-[#2C3E50] font-medium text-sm leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Features;

