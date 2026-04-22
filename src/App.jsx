import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import VideoSection from './components/VideoSection';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show mobile CTA after scrolling 400px
      if (window.scrollY > 400) {
        setShowMobileCTA(true);
      } else {
        setShowMobileCTA(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <Hero />
        <Problem />
        
        <VideoSection 
          title="Hear the AI Handle a Real Lead"
          subtext="This is what your leads will experience — a natural, conversational AI that responds in under 60 seconds, qualifies the call, and books the appointment without any human involvement."
          label="[Demo Call Video — Insert embed]"
          footerText="No scripts that sound robotic. No hold music. Just a fast, professional response every time."
          ctaText="Book Your Free Demo"
        />

        <HowItWorks />

        <VideoSection 
          title="See the Whole System in 5 Minutes"
          subtext="A full walkthrough of how the AI handles a lead from first call to booked appointment — including the SMS follow-up sequence for leads that don't answer."
          label="[Walkthrough Video — Insert embed]"
          ctaText="Book Your Free Demo"
        />

        <Features />
        <Guarantee />
        <FAQ />
        <Booking />
      </main>

      <Footer />

      {/* Floating Mobile CTA */}
      <AnimatePresence>
        {showMobileCTA && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 z-40 md:hidden"
          >
            <a
              href="#booking"
              className="w-full bg-electric text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
            >
              Book Free Demo →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
