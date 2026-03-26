import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ArrowRight, MessageCircle } from 'lucide-react';
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import Community from '../../components/Community';
import PledgeAndEvents from '../../components/PledgeAndEvents';

const LandingPage = () => {
  return (
    <>
      <Hero />
      <div className="relative z-10 w-full bg-white">
        <Features />
        <Community />
        <PledgeAndEvents />
        
        {/* Final CTA Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden bg-[#000000] p-12 lg:p-20 text-center"
          >
            {/* Blue glow effects */}
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#4280F4]/20 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#4280F4]/15 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(66,128,244,0.12),transparent_60%)] pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/20 border border-[#4280F4]/30 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-6">
                Join Axibator
              </div>

              <motion.h3 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight"
              >
                Ready to Build{' '}
                <span className="text-[#4280F4]">Without Waiting?</span>
              </motion.h3>

              <p className="text-base lg:text-lg text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
                Axibator is more than a program—it's a launchpad for the next generation of Indian founders. Join a tribe that values execution over permission.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  className="group inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-[#4280F4] hover:bg-[#2563EB] rounded-2xl shadow-xl hover:shadow-[#4280F4]/30 hover:shadow-2xl transform hover:scale-105 transition-all duration-300" 
                  href="/apply/"
                >
                  <Rocket className="w-5 h-5 mr-2.5 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="mr-2">Apply to Cohort</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                
                <a 
                  className="group inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white border-2 border-white/20 hover:border-white/40 rounded-2xl hover:bg-white/5 transition-all duration-300" 
                  href="/community/"
                >
                  <MessageCircle className="w-5 h-5 mr-2.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="mr-2">Join Community</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </>
  );
};

export default LandingPage;
