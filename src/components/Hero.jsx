import React, { Suspense } from 'react';
import { Rocket, ArrowRight, MessageCircle, Download, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import HeroScene from './HeroScene';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#000000] pt-16 md:pt-20 lg:pt-24 z-10">
      {/* Background blue glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(66,128,244,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(66,128,244,0.08),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            {/* Label badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4280F4]/15 border border-[#4280F4]/30 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Execution-First Incubator</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-black leading-[1.08] mb-5 md:mb-6 tracking-tight">
              <span className="text-white block">Where Founders</span>
              <span className="text-white block">Find{' '}
                <span className="relative inline-block">
                  <span className="text-[#4280F4]">Direction</span>
                  <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-[#4280F4]/40 rounded-full" />
                </span>
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-xl font-medium text-white/60 italic mb-3">
              — and the Grit to Build Bold.
            </p>
            
            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
              More than a program. A launchpad for grassroots and student founders. Axibator supports first-time founders from{' '}
              <span className="text-[#4280F4] font-semibold">small towns, campuses, and communities</span>{' '}
              with clarity, systems, and support.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 md:gap-4 mb-10">
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  className="group inline-flex items-center justify-center px-7 py-3.5 text-base font-bold text-white bg-[#4280F4] hover:bg-[#2563EB] rounded-xl shadow-lg hover:shadow-[#4280F4]/40 hover:shadow-xl transform hover:scale-105 transition-all duration-300 min-h-[52px]" 
                  href="/apply/"
                >
                  <Rocket className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="mr-1">Apply to Cohort</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                
                <a 
                  className="group inline-flex items-center justify-center px-7 py-3.5 text-base font-bold text-white border-2 border-white/20 hover:border-white/40 rounded-xl hover:bg-white/5 transition-all duration-300 min-h-[52px]" 
                  href="/community/"
                >
                  <MessageCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  <span className="mr-1">Join Community</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
              
              <div>
                <a 
                  className="group inline-flex items-center justify-center px-7 py-3.5 text-base font-medium text-white/50 hover:text-white/80 transition-all duration-200 min-h-[44px]" 
                  href="/resources-page/#downloads"
                >
                  <Download className="w-4 h-4 mr-2 opacity-60" />
                  <span>Download Program Deck</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300 opacity-60" />
                </a>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm">
              {[
                { label: 'Grassroots Focused', color: '#4280F4' },
                { label: 'Student Founders', color: '#FFFFFF' },
                { label: 'Community Driven', color: '#D9D9D9' },
              ].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: color }} />
                  <span className="text-white/50 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content – 3D Scene */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="relative w-full hidden sm:block h-72 sm:h-96 md:h-[460px] lg:h-[540px] xl:h-[600px]"
          >
            {/* Subtle glow behind the 3D scene */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(66,128,244,0.15),transparent_70%)] rounded-3xl pointer-events-none" />
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border-2 border-[#4280F4]/30 border-t-[#4280F4] animate-spin" />
              </div>
            }>
              <HeroScene />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;

