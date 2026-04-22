import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-electric transition-colors group"
      >
        <span className="text-navy font-semibold text-lg pr-8">{question}</span>
        <ChevronDown 
          size={20} 
          className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-electric' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "Does the AI actually sound natural?",
      answer: "Yes. Our AI voice agents use advanced neural text-to-speech technology that captures human-like tone, pacing, and inflection. In most cases, customers don't even realize they're speaking with an AI — they just appreciate the immediate response."
    },
    {
      question: "What if I already have someone answering phones?",
      answer: "MPA Collective acts as a fail-safe. We only trigger the AI when a call is missed or comes in after hours. We supplement your existing team, ensuring that 100% of your leads are handled even when your staff is busy or away."
    },
    {
      question: "What do I need to get started?",
      answer: "Very little. We'll need a 30-minute call to understand your business details, access to your calendar (Google, Outlook, etc.), and a way to route your missed calls to our system. We handle all the technical integration."
    },
    {
      question: "Which businesses is this built for?",
      answer: "We specialize in home service contractors — HVAC, plumbing, electrical, roofing, and restoration. Any business where a fast response to a service request is the difference between a booked job and a lost lead."
    },
    {
      question: "Is there a long-term contract?",
      answer: "No. After your initial 30-day trial, we move to a month-to-month retainer. We believe in earning your business every single month through performance, not legal bindings."
    },
    {
      question: "How does the lead reactivation campaign work?",
      answer: "We take your list of past leads who never booked and have our AI reach out via SMS. It's a low-pressure way to check if they still need help, often turning 'dead' leads into new revenue without any additional ad spend."
    },
    {
      question: "What if we don't hit 10 appointments?",
      answer: "Then you pay nothing. It's that simple. We take the risk because we know the system works. If we don't deliver the results we promised, the trial is free."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy">Common Questions</h2>
        </div>
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border shadow-subtle px-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
