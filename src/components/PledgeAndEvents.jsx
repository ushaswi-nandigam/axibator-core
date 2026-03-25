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
    <div className="space-y-16 lg:space-y-24 py-16 md:py-24 relative z-10 overflow-hidden">
      {/* Founder's Pledge */}
      <section id="pledge" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-[#015352] to-[#16A085] bg-clip-text text-transparent">Founder's Pledge</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pledges.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay }}
              className="bg-white/80 backdrop-blur-2xl rounded-2xl p-8 border border-[#16A085]/20 shadow-2xl text-center group hover:scale-[1.05] transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#015352] to-[#16A085] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:rotate-12 transition-transform">
                <p.icon className="w-8 h-8 text-white" />
              </div>
              <blockquote className="text-xl font-bold text-[#2C3E50] italic">"{p.text}"</blockquote>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-[#015352] to-[#16A085] bg-clip-text text-transparent">Upcoming Events Preview</h2>
          <p className="text-base sm:text-lg text-[#2C3E50] max-w-2xl mx-auto">Join our community events across India</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((e, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: e.delay }}
              className="bg-white/80 backdrop-blur-2xl rounded-2xl border border-[#16A085]/20 shadow-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <span className="px-3 py-1 bg-[#16A085]/10 text-[#015352] text-xs font-bold rounded-full">{e.type}</span>
                  <div className="text-right text-xs text-[#2C3E50]/70 font-semibold">{e.attendees} attendees</div>
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-2 group-hover:text-[#015352] transition-colors">{e.title}</h3>
                <p className="text-[#2C3E50]/80 text-sm mb-6">{e.desc}</p>
                <div className="space-y-3 text-sm text-[#2C3E50] font-medium">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-3 text-[#16A085]" />
                    <span>{e.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-3 text-[#16A085]" />
                    <span>{e.time}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-3 text-[#16A085]" />
                    <span>{e.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a className="group inline-flex items-center justify-center px-8 py-4 text-brand-primary font-bold bg-white/80 backdrop-blur-sm border-2 border-brand-secondary/30 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-brand-secondary/10 transition-all duration-300" href="/events/">
            <Calendar className="w-5 h-5 mr-3" />
            <span className="mr-2">See Full Calendar</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default PledgeAndEvents;

