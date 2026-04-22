import React from 'react';
import { motion } from 'framer-motion';

const StepCard = ({ number, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white p-8 rounded-xl border border-border shadow-subtle flex flex-col h-full"
  >
    <div className="text-5xl font-light text-electric/30 mb-6">{number}</div>
    <h3 className="text-xl font-bold text-navy mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Simple Setup. Real Results.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <StepCard 
            number="01"
            title="30-Minute Onboarding Call"
            description="We learn your business, service area, and what a qualified lead looks like for you. That's all we need to get started."
            delay={0.1}
          />
          <StepCard 
            number="02"
            title="We Build Everything in 48 Hours"
            description="We build your AI agent, write the call scripts, connect your calendar, and configure your SMS follow-up. You don't touch anything."
            delay={0.2}
          />
          <StepCard 
            number="03"
            title="Your Calendar Starts Filling Up"
            description="Every missed call and inbound lead gets a response in under 60 seconds. Qualified appointments land on your calendar automatically."
            delay={0.3}
          />
        </div>

        <div className="text-center">
          <p className="text-gray-500 font-medium">You stay focused on the work. We handle the rest.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
