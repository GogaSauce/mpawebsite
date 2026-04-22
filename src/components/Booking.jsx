import React from 'react';
import { motion } from 'framer-motion';

const Booking = () => {
  return (
    <section id="booking" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Book Your Free 30-Minute Call</h2>
          <p className="text-gray-600 text-lg">
            We'll walk through how the system works, answer your questions, and — if it's a fit — get your trial set up before the call ends.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="w-full bg-white rounded-2xl border border-border shadow-subtle overflow-hidden min-h-[700px]">
            <iframe 
              src="https://cal.com/aaron-paudel-jpxejl?embed=true" 
              style={{ width: '100%', height: '700px', border: 'none' }}
              title="Schedule a call with Aaron Paudel"
            ></iframe>
          </div>
          <p className="mt-8 text-center text-gray-400 text-sm font-medium">No obligation. No hard sell.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
