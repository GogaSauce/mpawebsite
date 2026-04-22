import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const ActivityFeed = () => {
  const [entries, setEntries] = useState([
    { id: 1, type: 'missed', text: 'Missed call detected → Callback initiated', time: '0:03 ago' },
    { id: 2, type: 'qualified', text: 'Lead qualified — AC repair, Lakewood CO', time: '1:14 ago' },
    { id: 3, type: 'booked', text: 'Appointment booked → Thu Jul 17, 9:00 AM', time: '2:41 ago' },
  ]);

  const allPossibleEntries = [
    { type: 'missed', text: 'Missed call detected → Callback initiated' },
    { type: 'qualified', text: 'Lead qualified — Boiler repair, Aurora CO' },
    { type: 'booked', text: 'Appointment booked → Fri Jul 18, 11:30 AM' },
    { type: 'missed', text: 'Inbound lead received → SMS response sent' },
    { type: 'qualified', text: 'Lead qualified — Emergency HVAC, Denver CO' },
    { type: 'booked', text: 'Appointment booked → Mon Jul 21, 8:00 AM' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomEntry = allPossibleEntries[Math.floor(Math.random() * allPossibleEntries.length)];
      setEntries(prev => [
        { id: Date.now(), ...randomEntry, time: 'Just now' },
        ...prev.slice(0, 2)
      ]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-xl border border-border shadow-subtle p-6 max-w-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-navy">AI Agent — Live</h3>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs text-gray-500 font-medium">Running 24/7</span>
        </div>
      </div>
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.4 }}
              className="pb-4 border-b border-border last:border-0 last:pb-0"
            >
              <p className="text-sm text-navy mb-1">{entry.text}</p>
              <p className="text-xs text-gray-400">{entry.time}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">
              AI LEAD RESPONSE FOR HOME SERVICE CONTRACTORS
            </span>
            <h1 className="text-4xl md:text-6xl text-navy font-bold leading-[1.1] mb-6">
              We'll Book You 10 Appointments in 30 Days. Or You Don't Pay.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              MPA Collective deploys an AI voice agent that responds to every missed call and inbound lead in under 60 seconds — qualifying them and booking appointments directly to your calendar, around the clock.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a 
                href="#booking" 
                className="bg-electric text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-navy transition-all flex items-center justify-center gap-2 group"
              >
                Book Your Free Demo
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            <p className="text-sm text-gray-400 mb-8">
              Free 30-minute call. No pitch decks.
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {[
                "No long-term contracts",
                "Up and running in 48 hours",
                "10 appointments guaranteed or it's free"
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="bg-electric/10 p-1 rounded-full">
                    <Check size={14} className="text-electric" />
                  </div>
                  <span className="text-sm font-medium text-gray-500">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <ActivityFeed />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
