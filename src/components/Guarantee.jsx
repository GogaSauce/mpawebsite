import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Guarantee = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-[680px] mx-auto text-center"
        >
          <span className="inline-block text-electric text-xs font-bold tracking-widest uppercase mb-4">
            OUR GUARANTEE
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-8">
            10 Appointments in 30 Days — Or You Pay Nothing.
          </h2>
          
          <div className="text-left border-l-4 border-electric pl-8 py-2 mb-12">
            <p className="text-lg text-gray-600 leading-relaxed italic">
              "We run a 30-day trial where you only pay per appointment booked — $150 to $200 each. If we don't deliver at least 10 booked appointments, you owe us nothing. Once we prove the system works, you move to a straightforward monthly retainer. The risk is entirely ours."
            </p>
          </div>

          <div className="flex justify-center">
            <a 
              href="#booking" 
              className="bg-electric text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-navy transition-all flex items-center gap-2 group"
            >
              Claim Your Guarantee
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Guarantee;
