import React from 'react';
import { Hammer, MessageCircle, Target, Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const PledgeAndEvents = () => {
  const pledges = [
    { text: "I will build, not wait.", icon: Hammer, delay: 0 },
    { text: "I will ask for feedback, not permission.", icon: MessageCircle, delay: 0.1 },
    { text: "I will learn by doing, not watching.", icon: Target, delay: 0.2 },
  ];

  const events = [
    {
      title: "Build Weekend Vizag",
      type: "Build Sprint",
      attendees: "100",
      desc: "48-hour build marathon for Andhra Founders",
      date: "Friday, Aug 15",
      time: "09:00",
      location: "Innovation Hub, Visakhapatnam",
      delay: 0
    },
    {
      title: "Synergy Night Hyderabad",
      type: "Networking",
      attendees: "150",
      desc: "Connect with fellow Founders and mentors",
      date: "Friday, Aug 22",
      time: "18:30",
      location: "T-Hub, Hyderabad",
      delay: 0.15
    }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-16 md:py-24 relative z-10 overflow-hidden bg-white">
      {/* Founder's Pledge */}
      <section id="pledge" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/8 border border-[#4280F4]/20 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-4">
            Values
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-[#000000]">Founder's Pledge</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pledges.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay }}
              className="group relative bg-[#000000] rounded-2xl p-8 text-center border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_16px_50px_rgba(66,128,244,0.2)] hover:border-[#4280F4]/30 transition-all duration-300 hover:translate-y-[-4px] overflow-hidden"
            >
              {/* Subtle glow on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#4280F4] opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-[#4280F4]/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-[#4280F4] rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <blockquote className="text-lg font-bold text-white italic leading-relaxed">"{p.text}"</blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#4280F4]/8 border border-[#4280F4]/20 text-[#4280F4] text-xs font-bold uppercase tracking-widest mb-4">
            Events
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-[#000000] mb-4">Upcoming Events</h2>
          <p className="text-base sm:text-lg text-[#000000]/60 max-w-2xl mx-auto">Join our community events across India</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {events.map((e, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: e.delay }}
              className="group bg-white border border-[#D9D9D9] rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_12px_40px_rgba(66,128,244,0.1)] hover:border-[#4280F4]/25 transition-all duration-300 hover:translate-y-[-3px]"
            >
              {/* Top colored stripe */}
              <div className="h-1.5 bg-[#4280F4]" />
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <span className="px-3 py-1.5 bg-[#4280F4]/8 text-[#4280F4] text-xs font-bold rounded-full border border-[#4280F4]/15">{e.type}</span>
                  <div className="text-right text-xs text-[#000000]/40 font-semibold">{e.attendees} attendees</div>
                </div>
                <h3 className="text-2xl font-black text-[#000000] mb-2 group-hover:text-[#4280F4] transition-colors duration-200">{e.title}</h3>
                <p className="text-[#000000]/60 text-sm mb-6">{e.desc}</p>
                <div className="space-y-2.5 text-sm text-[#000000]/70 font-medium">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-3 text-[#4280F4]" />
                    <span>{e.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-3 text-[#4280F4]" />
                    <span>{e.time}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-3 text-[#4280F4]" />
                    <span>{e.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a 
            className="group inline-flex items-center justify-center px-8 py-3.5 text-[#000000] font-bold bg-white border-2 border-[#D9D9D9] rounded-2xl shadow-sm hover:border-[#4280F4] hover:text-[#4280F4] transition-all duration-300" 
            href="/events/"
          >
            <Calendar className="w-5 h-5 mr-3 opacity-60 group-hover:opacity-100 transition-opacity" />
            <span className="mr-2">See Full Calendar</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default PledgeAndEvents;

