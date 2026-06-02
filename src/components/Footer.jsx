import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#040706] border-t border-[#2C423F]/20 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* Column 1: Platform Overview */}
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-[#2C423F] border border-[#34D399]/40 flex items-center justify-center font-black text-[#34D399] text-base">
              M
            </div>
            <span className="font-black text-lg tracking-wider text-white">METROSITES</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
            Providing high-velocity, interactive online learning spaces designed to boost grades for South African Grade 8 to 12 learners during holiday cycles.
          </p>
        </div>

        {/* Column 2: Subjects & Framework */}
        <div className="space-y-3">
          <h4 className="text-xs font-black tracking-widest text-white uppercase">Curriculum Focus</h4>
          <ul className="text-sm space-y-2 font-medium text-gray-500">
            <li className="hover:text-[#34D399] transition-colors cursor-pointer">Mathematics Mastery</li>
            <li className="hover:text-[#34D399] transition-colors cursor-pointer">Physical Sciences Practice</li>
            <li className="hover:text-[#34D399] transition-colors cursor-pointer">CAPS Alignment Structure</li>
            <li className="hover:text-[#34D399] transition-colors cursor-pointer">Interactive Question Banks</li>
          </ul>
        </div>

        {/* Column 3: Admissions Support */}
        <div className="space-y-3">
          <h4 className="text-xs font-black tracking-widest text-white uppercase">Admissions</h4>
          <ul className="text-sm space-y-2 font-medium text-gray-500">
            <li><span className="text-[#34D399]">●</span> Enrolments Open</li>
            <li>Total Camp Investment: R850</li>
            <li className="hover:text-[#34D399] transition-colors"><a href="https://wa.me/your-number" target="_blank" rel="noreferrer">Instant WhatsApp Helpline</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal Baseline Disclaimer */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-[#2C423F]/10 text-center text-[11px] font-semibold tracking-wider text-gray-600 space-y-2">
        <p>© {new Date().getFullYear()} METROSITES LEARNING PLATFORM. ALL RIGHTS RESERVED.</p>
        <p className="text-gray-700">NATIONAL CURRICULUM ASSESSMENT POLICY STATEMENT (CAPS) COMPLIANT DELIVERY ENGINE.</p>
      </div>
    </footer>
  );
}