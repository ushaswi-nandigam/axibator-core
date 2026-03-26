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
    { value: "25+", label: "MVPs Launching", icon: Hammer },
    { value: "500+", label: "Founders in Community", icon: Users },
    { value: "₹5L+", label: "Builder Credits Ready", icon: DollarSign },
    { value: "5+", label: "Rural Labs Piloting", icon: Sprout },
  ];

  const corePrinciples = [
    "No pitch decks needed to join. Just progress.",
    "No perfect English required. Just clarity of intent.",
    "No startup surname. Just hustle.",
    "No hierarchy. Just squads."
  ];

  const statusColors = {
    'In Progress': 'bg-[#4280F4]/10 text-[#4280F4]',
    'Ready': 'bg-emerald-50 text-emerald-600',
    'Planning': 'bg-[#D9D9D9] text-[#000000]/60',
    'Active': 'bg-[#4280F4]/10 text-[#4280F4]',
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-16 md:py-24 relative z-10 overflow-hidden bg-white">
      {/* What is Axibator */}
      <section id="what-is-axibator?" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden border border-[#D9D9D9] bg-white shadow-[0_4px_40px_rgba(0,0,0,0.06)]"
        >
          {/* Accent top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#4280F4]" />
          <div className="p-8 lg:p-12 text-center">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/8 border border-[#4280F4]/20 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-6">
              About
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-[#000000] mb-6">What is Axibator?</h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-xl text-[#000000] leading-relaxed mb-4">
                <span className="font-black text-[#4280F4]">Axibator</span>{' '}={' '}
                <span className="text-[#000000] font-bold">Axis</span>{' '}(Direction) +{' '}
                <span className="text-[#000000] font-bold">Incubator</span>{' '}(Nurture)
              </p>
              <p className="text-base lg:text-lg text-[#000000]/70 leading-relaxed">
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
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/8 border border-[#4280F4]/20 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-4">
            Goals
          </div>
          <h2 className="text-3xl lg:text-4xl font-black mb-4 text-[#000000]">North Star Goals</h2>
          <p className="text-base sm:text-lg text-[#000000]/60 max-w-2xl mx-auto">Our goals for year one are ambitious, but grounded in the reality of what Bharat needs today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {goals.map((goal, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: goal.delay }}
              className="group relative bg-white border border-[#D9D9D9] rounded-2xl p-6 shadow-sm hover:shadow-[0_8px_30px_rgba(66,128,244,0.12)] hover:border-[#4280F4]/30 transition-all duration-300 hover:translate-y-[-2px]"
            >
              <div className="flex items-start space-x-4">
                <div className="w-11 h-11 bg-[#4280F4] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <goal.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-2 ${statusColors[goal.status] || 'bg-[#D9D9D9] text-[#000000]/60'}`}>{goal.status}</span>
                  <p className="text-[#000000] font-semibold leading-relaxed">{goal.title}</p>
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
          className="relative rounded-3xl overflow-hidden bg-[#000000] p-8 lg:p-12 shadow-2xl"
        >
          {/* Blue glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#4280F4]/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4280F4]/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/20 border border-[#4280F4]/30 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-4">
                Impact
              </div>
              <h2 className="text-3xl lg:text-4xl font-black text-white">Built for Founders Who Don't Wait</h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-14 h-14 bg-[#4280F4]/15 border border-[#4280F4]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#4280F4] transition-colors duration-300">
                    <stat.icon className="w-7 h-7 text-[#4280F4] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-white/50 font-medium text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {corePrinciples.map((text, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/8 hover:border-[#4280F4]/30 transition-all duration-200">
                  <p className="text-white/70 font-medium text-sm leading-snug">{text}</p>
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

