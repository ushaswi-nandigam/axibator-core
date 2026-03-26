import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, Target, ArrowRight, Sparkles, Filter, ChevronRight } from 'lucide-react';

const EventsPage = () => {
  const categories = ["All Events", "Build Sprints", "Networking", "Workshops", "Community"];

  const events = [
    {
      title: "Build Weekend Vizag",
      type: "Build Sprint",
      attendees: "100",
      desc: "A 48-hour build marathon for founders to go from concept to testable MVP prototype with developer support.",
      date: "Friday, Aug 15",
      time: "09:00 AM",
      location: "Innovation Hub, Visakhapatnam",
      color: "from-[#4280F4] to-[#93B4F8]"
    },
    {
      title: "Synergy Night Hyderabad",
      type: "Networking",
      attendees: "150",
      desc: "Connect with Tier-1 mentors and fellow founders in an informal action-focused mixer at T-Hub.",
      date: "Friday, Aug 22",
      time: "06:30 PM",
      location: "T-Hub, Hyderabad",
      color: "from-[#4280F4] to-[#000000]"
    },
    {
      title: "Rural Innovation Lab Showcase",
      type: "Workshop",
      attendees: "50",
      desc: "A hands-on workshop to learn decentralized problem solving for Tier 2/3 city logistics and agricultural supply chains.",
      date: "Saturday, Sep 5",
      time: "10:00 AM",
      location: "Community Center, Kurnool",
      color: "from-[#000000] to-[#4280F4]"
    },
    {
        title: "Founder's Circle Guntur",
        type: "Community",
        attendees: "30",
        desc: "An exclusive peer-to-peer dinner for local founders to discuss growth challenges and shared resources in Andhra Pradesh.",
        date: "Tuesday, Sep 15",
        time: "07:30 PM",
        location: "Founders Office, Guntur",
        color: "from-[#4280F4] to-[#93B4F8]"
    }
  ];

  return (
    <div className="pt-24 lg:pt-32 min-h-screen bg-[#FFFFFF] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(243,156,18,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4280F4]/10 text-[#000000] text-sm font-bold mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>Community Echo</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-[#000000] via-[#4280F4] to-[#000000] bg-clip-text text-transparent mb-8"
          >
            Where Ideas <br /> Find Momentum
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg lg:text-xl text-[#000000]/70 max-w-3xl mx-auto leading-relaxed font-semibold italic"
          >
            "Join our sprints, networking nights, and localized workshops across the country."
          </motion.p>
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 px-4">
            {categories.map((cat, i) => (
                <button 
                  key={i} 
                  className={`px-6 py-2 rounded-full text-sm font-bold border transition-all duration-300 ${i === 0 ? 'bg-[#000000] text-white border-transparent shadow-lg shadow-[#000000]/20' : 'bg-white text-[#000000]/70 border-[#4280F4]/20 hover:border-[#000000] hover:text-[#000000]'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-24">
          {events.map((e, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 backdrop-blur-2xl rounded-3xl border border-[#4280F4]/20 shadow-2xl overflow-hidden group hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row h-full"
            >
              <div className={`md:w-12 bg-gradient-to-b ${e.color} flex items-center justify-center shadow-inner`}>
                  <div className="md:-rotate-90 text-[10px] font-black uppercase text-white tracking-widest whitespace-nowrap px-4 py-2 border border-white/20 rounded-lg backdrop-blur-md">
                      Next Month
                  </div>
              </div>
              
              <div className="p-8 flex-1">
                <div className="flex items-start justify-between mb-6">
                  <div className="inline-flex items-center px-3 py-1 bg-[#4280F4]/10 text-[#000000] text-xs font-bold rounded-full group-hover:scale-110 transition-transform origin-left">
                     {e.type}
                  </div>
                  <div className="flex items-center text-xs text-[#000000]/60 font-bold">
                     <Users className="w-3.5 h-3.5 mr-1.5" />
                     {e.attendees} Founders Attending
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-[#000000] mb-4 group-hover:text-[#000000] transition-colors">{e.title}</h3>
                <p className="text-[#000000]/70 text-sm mb-8 leading-relaxed font-medium">"{e.desc}"</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 pt-8 border-t border-[#4280F4]/10">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-3 text-[#4280F4] flex-shrink-0" />
                    <div>
                        <div className="text-[10px] uppercase font-bold text-[#000000]/40 mb-0.5">Date</div>
                        <div className="text-xs font-black text-[#000000]">{e.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-3 text-[#4280F4] flex-shrink-0" />
                    <div>
                        <div className="text-[10px] uppercase font-bold text-[#000000]/40 mb-0.5">Time</div>
                        <div className="text-xs font-black text-[#000000]">{e.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-3 text-[#4280F4] flex-shrink-0" />
                    <div>
                        <div className="text-[10px] uppercase font-bold text-[#000000]/40 mb-0.5">Location</div>
                        <div className="text-xs font-black text-[#000000]">{e.location}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                    <button className="group btn-primary !px-8 !py-3 text-sm">
                       <span>RSVP Now</span>
                       <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="text-[#4280F4] font-black text-xs hover:translate-x-1 transition-transform inline-flex items-center">
                         Event Details <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
