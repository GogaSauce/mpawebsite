import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const FeatureItem = ({ title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="py-8 border-b border-border last:border-0"
  >
    <div className="flex gap-4">
      <div className="bg-electric/10 p-1.5 rounded-full h-fit mt-1">
        <Check size={18} className="text-electric" />
      </div>
      <div>
        <h3 className="font-bold text-navy text-lg mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  </motion.div>
);

const Features = () => {
  const features = [
    {
      title: "AI Voice Agent",
      description: "Calls back every missed lead in under 60 seconds, day or night."
    },
    {
      title: "SMS Follow-Up Sequences",
      description: "Automated texts nurture leads who don't answer until they're ready to book."
    },
    {
      title: "Automatic Appointment Booking",
      description: "Qualified leads get booked directly into your calendar. No back-and-forth."
    },
    {
      title: "Lead Reactivation Campaign",
      description: "We contact your old leads and convert ones you already paid for."
    },
    {
      title: "Google Review Automation",
      description: "After every completed job, customers receive a text prompt to leave a review."
    },
    {
      title: "Live Reporting Dashboard",
      description: "Every call, lead, and booked appointment visible in real time."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Everything That Comes With MPA Collective</h2>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-16">
          {features.map((feature, i) => (
            <FeatureItem 
              key={i}
              title={feature.title}
              description={feature.description}
              delay={i * 0.1}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-500 text-sm">All technical setup, integration, and ongoing maintenance is handled by us.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
