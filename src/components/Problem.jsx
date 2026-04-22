import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const StatCard = ({ number, suffix, label, prefix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Cleanly parse number for counting (handles "78", "5", "200")
  const target = parseFloat(number.replace(/[^0-9.]/g, ''));

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 1500; // ms
      const increment = target / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="bg-white p-8 rounded-xl border border-border shadow-subtle flex flex-col items-center text-center">
      <div className="text-4xl md:text-5xl font-bold text-navy mb-2">
        {prefix}{count}{suffix}
      </div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
    </div>
  );
};

const Problem = () => {
  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
            You're Paying for Leads You'll Never Close
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Most HVAC and home service owners are on the job when the phone rings. By the time you call back — even an hour later — that customer has already hired someone else. It's not a lead quality problem. It's a response time problem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard 
            number="78" 
            suffix="%" 
            label="of leads hire the first company that responds" 
          />
          <StatCard 
            number="5" 
            suffix=" min" 
            label="the window before a lead moves on" 
          />
          <StatCard 
            number="200" 
            prefix="$"
            suffix="+" 
            label="lost per missed lead after ad spend" 
          />
        </div>
      </div>
    </section>
  );
};

export default Problem;
