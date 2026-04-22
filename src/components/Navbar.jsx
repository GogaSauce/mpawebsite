import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border h-16 flex items-center">
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="text-navy font-bold text-xl tracking-tight">
          MPA Collective
        </div>
        <div className="flex items-center gap-6">
          <a 
            href="#how-it-works" 
            className="hidden md:block text-navy font-medium hover:text-electric transition-colors"
          >
            How It Works
          </a>
          <a 
            href="#booking" 
            className="bg-electric text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-navy transition-all"
          >
            Book a Free Demo
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
