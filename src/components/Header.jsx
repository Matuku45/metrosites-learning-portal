import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const campWhatsappUrl = "https://wa.me/27813186838?text=Hi%20I%20am%20interested%20in%20the%20online%20tutoring%20camp";

  return (
    <header className="w-full bg-[#060A09]/90 backdrop-blur-md border-b border-[#2C423F]/30 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Platform Branding Logo */}
        <Link to="/" className="flex items-center space-x-3 group focus:outline-none">
          <div className="w-9 h-9 rounded-lg bg-[#2C423F] border border-[#34D399]/40 flex items-center justify-center font-black text-[#34D399] text-lg group-hover:border-[#34D399] transition-colors duration-200">
            M
          </div>
          <span className="font-black text-xl tracking-wider text-white">
            METROSITES <span className="text-[#34D399] text-xs font-bold tracking-[0.2em] block -mt-1">LEARNING PORTAL</span>
          </span>
        </Link>

        {/* Navigation Links - Always visible on desktop, inline-scrollable or wrapped on small mobile layout profiles */}
        <nav className="flex items-center space-x-4 md:space-x-8 font-semibold text-xs md:text-sm tracking-wide text-gray-300">
          <Link to="/" className="hover:text-[#34D399] transition-colors duration-200">Home</Link>
          <Link to="/services" className="hover:text-[#34D399] transition-colors duration-200">Services</Link>
          <Link to="/tutoring" className="hover:text-[#34D399] transition-colors duration-200">Tutoring</Link>
        </nav>

        {/* CTA Action Button - Stays visible clean across mobile and desktop breakpoints */}
        <div className="flex items-center">
          <a 
            href={campWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-[#2C423F] hover:bg-[#34D399] text-[#34D399] hover:text-[#060A09] font-bold text-xs md:text-sm px-3 md:px-5 py-2 md:py-2.5 rounded-xl border border-[#34D399]/30 hover:border-transparent transition-all duration-200"
          >
            Register <span className="hidden sm:inline">on WhatsApp</span> →
          </a>
        </div>

      </div>
    </header>
  );
}