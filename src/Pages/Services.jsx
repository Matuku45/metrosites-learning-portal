import React from 'react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="w-full min-h-screen bg-[#060A09] text-gray-100 py-20 relative">
      {/* Background Decorator */}
      <div className="absolute inset-0 bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-black tracking-[0.25em] text-[#34D399] uppercase">
            What We Do
          </h2>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
            Our Educational <span className="text-[#34D399]">Services</span>
          </h1>
          <p className="text-gray-400 text-lg font-medium">
            Explore our professional digital classroom frameworks engineered to drive student performance.
          </p>
        </div>

        {/* Services Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: Holiday Tutoring Camp (Primary Flagship Focus) */}
          <div className="bg-[#111817] border border-[#34D399]/30 p-8 rounded-2xl relative flex flex-col justify-between shadow-[0_0_30px_rgba(16,185,129,0.02)]">
            <div>
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#34D399] text-[#060A09] text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase">
                Enrolments Open
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#2C423F] flex items-center justify-center text-2xl mb-6">
                📚
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Online School Holiday Tutoring Camp</h3>
              <p className="text-gray-400 leading-relaxed text-sm mb-6">
                High-velocity Grade 8-12 online tutoring modules focusing intensively on Mathematics and Physical Sciences in immediate preparation for Term 3 targets.
              </p>
            </div>
            <Link 
              to="/tutoring" 
              className="w-full bg-[#2C423F]/50 hover:bg-[#34D399] text-[#34D399] hover:text-[#060A09] font-bold text-sm py-3 rounded-xl border border-[#34D399]/20 hover:border-transparent transition-all duration-200 block text-center"
            >
              Explore Camp Dashboard →
            </Link>
          </div>

          {/* Card 2: Custom Institutional Platforms (Placeholder for other services) */}
          <div className="bg-[#111817] border border-[#2C423F]/30 p-8 rounded-2xl flex flex-col justify-between opacity-75">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#2C423F]/40 flex items-center justify-center text-2xl mb-6">
                🖥️
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Custom LMS Architectures</h3>
              <p className="text-gray-400 leading-relaxed text-sm mb-6">
                Bespoke development of interactive digital infrastructure and learning management hubs tailored directly for academic facilities.
              </p>
            </div>
            <button className="w-full bg-transparent border border-[#2C423F] text-gray-500 font-bold text-sm py-3 rounded-xl cursor-not-allowed">
              Coming Soon
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}