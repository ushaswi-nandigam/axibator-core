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
      <div className="relative z-10 w-full">
        <Features />
        <Community />
        <PledgeAndEvents />
        
        {/* Final CTA Section */}
        <section id="ready-to-build-without-waiting?" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] relative p-12 lg:p-20 text-center overflow-hidden border border-[#16A085]/20 shadow-2xl"
          >
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#015352]/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#16A085]/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative z-10">
              <motion.h3 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C3E50] mb-8"
              >
                Ready to Build <span className="text-[#16A085] underline decoration-[#015352]/30">Without Waiting?</span>
              </motion.h3>
              <p className="text-lg lg:text-xl text-[#2C3E50]/80 mb-12 max-w-3xl mx-auto leading-relaxed font-semibold">
                Axibator is more than a program—it's a launchpad for the next generation of Indian founders. Join a tribe that values execution over permission.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a className="group relative inline-flex items-center justify-center px-12 py-5 text-xl font-bold text-white bg-gradient-to-r from-[#015352] to-[#16A085] rounded-2xl shadow-xl hover:shadow-[#16A085]/25 transform hover:scale-105 transition-all duration-300" href="/apply/">
                  <Rocket className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="mr-3">Apply to Cohort</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                
                <a className="group inline-flex items-center justify-center px-12 py-5 text-xl font-bold text-[#2C3E50] bg-white/80 backdrop-blur-sm border-2 border-[#16A085]/30 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-[#16A085]/10 transition-all duration-300" href="/community/">
                  <MessageCircle className="w-6 h-6 mr-3" />
                  <span className="mr-3">Join Community</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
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
