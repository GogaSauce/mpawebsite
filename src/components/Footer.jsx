import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-navy py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <div className="text-white font-bold text-xl mb-2">MPA Collective</div>
            <p className="text-gray-400 max-w-xs">
              AI-powered lead response for home service contractors.
            </p>
          </div>
          <div className="text-gray-400">
            <a href="mailto:hello@mpacollective.com" className="hover:text-white transition-colors">
              hello@mpacollective.com
            </a>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>© 2025 MPA Collective</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
