import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';

const VideoSection = ({ title, subtext, label, footerText, ctaText, ctaHref = "#booking" }) => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{title}</h2>
          <p className="text-gray-600 text-lg">{subtext}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="aspect-video bg-muted rounded-2xl border border-border shadow-subtle flex flex-col items-center justify-center relative group cursor-pointer overflow-hidden">
            <div className="absolute inset-0 bg-navy/5 group-hover:bg-navy/0 transition-colors"></div>
            <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform relative z-10">
              <Play size={32} fill="white" className="ml-1" />
            </div>
            <span className="mt-4 text-navy font-semibold relative z-10">{label}</span>
          </div>
          {footerText && (
            <p className="mt-6 text-gray-500 font-medium">{footerText}</p>
          )}
        </motion.div>

        <div className="flex justify-center">
          <a 
            href={ctaHref} 
            className="bg-electric text-white px-8 py-4 rounded-lg font-bold hover:bg-navy transition-all flex items-center gap-2 group"
          >
            {ctaText}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
