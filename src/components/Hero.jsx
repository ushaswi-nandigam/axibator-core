import React from 'react';
import { Rocket, ArrowRight, MessageCircle, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F8F9F9] via-[#F8F9F9] to-[#F8F9F9] pt-16 md:pt-20 lg:pt-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-[#015352] via-[#16A085] to-[#015352] bg-clip-text text-transparent block">Where Founders</span>
              <span className="bg-gradient-to-r from-[#2C3E50] via-[#2C3E50] to-[#015352] bg-clip-text text-transparent block">Find Direction</span>
            </h1>
            
            <div className="mb-4 md:mb-6">
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#2C3E50] italic">
                — and the Grit to Build Bold.
              </p>
            </div>
            
            <p className="text-base sm:text-lg lg:text-xl text-[#2C3E50] leading-relaxed mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0">
              More than a program. A launchpad for grassroots and student founders. Axibator supports first-time founders from
              <span className="text-[#16A085] font-semibold"> small towns, campuses, and communities</span> with clarity, systems, and support.
            </p>
            
            <div className="flex flex-col gap-3 md:gap-4 mb-8 md:mb-12">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <a className="group relative inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-bold text-white bg-gradient-to-r from-[#015352] to-[#16A085] rounded-xl md:rounded-2xl shadow-2xl hover:shadow-[#16A085]/25 transform hover:scale-105 transition-all duration-300 overflow-hidden min-h-[48px] md:min-h-[56px]" href="/apply/">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#16A085] to-[#015352] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-50"></div>
                  <Rocket className="relative z-10 w-4 h-4 md:w-5 md:h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative z-10 mr-2">Apply to Cohort</span>
                  <ArrowRight className="relative z-10 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                
                <a className="group inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-bold text-[#2C3E50] bg-[#F8F9F9]/80 backdrop-blur-xl border-2 border-[#16A085]/30 rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl hover:bg-[#16A085]/10 transition-all duration-300 min-h-[48px] md:min-h-[56px]" href="/community/">
                  <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  <span className="mr-2">Join Community</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <a className="group inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-bold text-[#015352] bg-white/80 backdrop-blur-xl border-2 border-[#16A085]/30 rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl hover:bg-[#16A085]/10 transition-all duration-300 min-h-[48px] md:min-h-[56px]" href="/resources-page/#downloads">
                  <Download className="w-4 h-4 md:w-5 md:h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  <span className="mr-2">Download Program Deck</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6 text-[#2C3E50]/70 text-sm">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#16A085] rounded-full mr-2 animate-pulse"></div>
                <span>Grassroots Focused</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#015352] rounded-full mr-2 animate-pulse"></div>
                <span>Student Founders</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#F39C12] rounded-full mr-2 animate-pulse"></div>
                <span>Community Driven</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative w-full h-64 hidden sm:block sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden"
          >
            <div className="relative w-full h-full flex items-center justify-center p-4 md:p-6 lg:p-8">
              <motion.img 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                alt="Axibator Hero - Startup Incubator Journey" 
                className="w-full h-full object-contain drop-shadow-lg md:drop-shadow-xl" 
                src="/_next/static/media/Axibator-hero.1a6dd454.svg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

