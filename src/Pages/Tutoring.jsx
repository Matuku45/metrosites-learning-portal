import React from 'react';

export default function Tutoring() {
  const whatsappUrl = "https://wa.me/27813186838?text=Hi%20I%20am%20interested%20in%20the%20online%20tutoring%20camp";

  return (
    <div className="w-full min-h-screen bg-[#060A09] text-gray-100 font-sans antialiased selection:bg-[#34D399] selection:text-[#060A09]">
      
      {/* HERO SECTION */}
      <section className="relative py-20 border-b border-[#2C423F]/20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
          <span className="bg-[#2C423F] text-[#34D399] text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase inline-block">
            Holiday Acceleration Campaign
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
            Online School Holiday <br />
            <span className="text-[#34D399]">Tutoring Camp</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Grade 8-12 comprehensive online tutoring for Mathematics and Physical Sciences explicitly engineered for high performance in Term 3.
          </p>
          <div className="pt-4">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-[#34D399] hover:bg-[#2bb481] text-[#060A09] font-black text-base px-8 py-4 rounded-xl transition-all duration-200 tracking-wide inline-block shadow-lg shadow-[#34D399]/10"
            >
              Register on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1: WHAT WE OFFER */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-xs font-black tracking-[0.2em] text-[#34D399] uppercase">01 // Architecture</h2>
          <h3 className="text-3xl font-extrabold text-white">What We Offer</h3>
          <p className="text-gray-400 leading-relaxed">
            Our system drops learners into an active, high-engagement digital space focused strictly on syllabus mastery and high-frequency examination drill models.
          </p>
          <ul className="space-y-3 font-medium text-sm text-gray-300">
            <li className="flex items-center space-x-3">
              <span className="text-[#34D399] font-bold">✓</span>
              <span>20 Complete Live Interactive Online Classes Combined</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-[#34D399] font-bold">✓</span>
              <span>Dual Syllabus Integration (Mathematics + Physical Sciences)</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-[#34D399] font-bold">✓</span>
              <span>Downloadable Study Blueprint Packages &amp; Formula Guides</span>
            </li>
          </ul>
        </div>
        <div className="bg-[#111817] border border-[#2C423F]/30 p-8 rounded-2xl space-y-4">
          <div className="text-xs font-bold text-[#34D399] tracking-widest uppercase">CAMP METRICS</div>
          <div className="text-5xl font-black text-white">20 <span className="text-xl text-gray-500 font-medium">Sessions</span></div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Every session layout is structured step-by-step with real-time feedback, bypassing boring lectures for problem mechanics.
          </p>
        </div>
      </section>

      {/* SECTION 2: WHO IT IS FOR */}
      <section className="bg-[#0B1311] border-y border-[#2C423F]/20 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-xs font-black tracking-[0.2em] text-[#34D399] uppercase">02 // Target Audience</h2>
            <h3 className="text-3xl font-extrabold text-white">Who It Is For</h3>
            <p className="text-gray-400 text-sm">Tailored across critical developmental phases in secondary education:</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#070C0B] p-6 rounded-xl border border-[#2C423F]/30">
              <h4 className="text-lg font-bold text-white mb-2">Junior Phase (Grades 8 &amp; 9)</h4>
              <p className="text-gray-400 text-xs leading-relaxed">For learners needing to consolidate abstract numeric transitions and lock down algebraic expression baselines securely before entering higher branches.</p>
            </div>
            <div className="bg-[#070C0B] p-6 rounded-xl border border-[#2C423F]/30">
              <h4 className="text-lg font-bold text-white mb-2">Intermediate Phase (Grades 10 &amp; 11)</h4>
              <p className="text-gray-400 text-xs leading-relaxed">For students tackling complex functions, vectors, introductory trigonometry, and stoichiometry who require structured problem-solving blueprints.</p>
            </div>
            <div className="bg-[#070C0B] p-6 rounded-xl border border-[#34D399]/30">
              <h4 className="text-lg font-bold text-white mb-2">Matric Readiness (Grade 12)</h4>
              <p className="text-gray-400 text-xs leading-relaxed">High-pressure training designed specifically to target core marks in sequences, calculus rules, and high-tier physics mechanics configurations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-black tracking-[0.2em] text-[#34D399] uppercase">03 // Framework</h2>
          <h3 className="text-3xl font-extrabold text-white">How It Works</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="space-y-2">
            <div className="text-[#34D399] font-black text-xl">01.</div>
            <h4 className="text-base font-bold text-white">WhatsApp Entry</h4>
            <p className="text-gray-500 text-xs leading-relaxed">Click registration links to route instantly to an allocations agent with your preferred grade track.</p>
          </div>
          <div className="space-y-2">
            <div className="text-[#34D399] font-black text-xl">02.</div>
            <h4 className="text-base font-bold text-white">Portal Clearance</h4>
            <p className="text-gray-500 text-xs leading-relaxed">Receive secure individual log-in credentials to clear entrance for live streaming channels.</p>
          </div>
          <div className="space-y-2">
            <div className="text-[#34D399] font-black text-xl">03.</div>
            <h4 className="text-base font-bold text-white">Attend Holiday Runs</h4>
            <p className="text-gray-500 text-xs leading-relaxed">Join the live classes conducted completely throughout the school holiday calendar window.</p>
          </div>
          <div className="space-y-2">
            <div className="text-[#34D399] font-black text-xl">04.</div>
            <h4 className="text-base font-bold text-white">Term 3 Victory</h4>
            <p className="text-gray-500 text-xs leading-relaxed">Walk straight into your school curriculum fully ahead of deadlines with optimized formulas.</p>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="bg-[#0B1311] border-y border-[#2C423F]/20 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-white">CAPS-Aligned Blueprints</h4>
            <p className="text-gray-400 text-xs leading-relaxed">We sync with your exact national school curriculum parameters, avoiding fluff to target core marks.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-white">Elastic Playback Vaults</h4>
            <p className="text-gray-400 text-xs leading-relaxed">Missed a session? Every interface stream records automatically to your permanent review cloud archive.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-white">Dedicated STEM Coaches</h4>
            <p className="text-gray-400 text-xs leading-relaxed">Classes are explicitly driven by specialists who break down dense engineering and calculations cleanly.</p>
          </div>
        </div>
      </section>

      {/* SECTION 5: PRICING / REGISTER CTA */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-br from-[#111817] to-[#0A1110] border border-[#2C423F] rounded-2xl p-8 md:p-12 space-y-6 shadow-xl">
          <div className="space-y-2">
            <h2 className="text-xs font-black tracking-widest text-[#34D399] uppercase">Simple Transparent Investment</h2>
            <h3 className="text-4xl font-black text-white">R850 <span className="text-sm font-normal text-gray-400">Total Fixed Pricing</span></h3>
          </div>
          <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
            Covers all 20 combined Mathematics and Physical Science digital layout runs, system study packs, and post-session playback permissions.
          </p>
          <div className="pt-4">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-[#34D399] hover:bg-[#2bb481] text-[#060A09] font-black text-sm px-8 py-3.5 rounded-xl transition-all duration-200 tracking-wide inline-block shadow-md"
            >
              Register on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}