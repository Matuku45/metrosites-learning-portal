import React, { useState, useEffect } from 'react';

// Import local platform carousel SVG assets - ensure these match your local filenames
import coureselImg from '../assets/couresel.svg';
import coureslImg from '../assets/couresl.svg';
import couresl2Img from '../assets/couresl2.svg';

export default function Home() {
  const carouselSlides = [coureselImg, coureslImg, couresl2Img];
  const [currentIndex, setCurrentIndex] = useState(0);
  const campWhatsappUrl = "https://wa.me/27813186838?text=Hi%20I%20am%20interested%20in%20the%20online%20tutoring%20camp";

  // Auto-play timer for the header banner space
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === carouselSlides.length - 1 ? 0 : prevIndex + 1
      );
    }, 7000);
    return () => clearInterval(timer);
  }, [carouselSlides.length]);

  return (
    <div className="w-full min-h-screen bg-[#060A09] text-gray-100 font-sans antialiased selection:bg-[#34D399] selection:text-[#060A09]">
      
      {/* SECTION 1: HERO ACTION REGION & SMART CAROUSEL */}
      {/* aspect-[16/10] guarantees SVGs scale properly on mobile layout widths without getting squished */}
      <section className="relative w-full aspect-[16/10] md:h-[75vh] lg:h-[85vh] overflow-hidden border-b border-[#2C423F]/30 bg-[#040706]">
        {/* Decorative Grid Backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none z-20" />
        
        {/* Dynamic Image Canvas Frame */}
        <div className="w-full h-full relative group">
          {carouselSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                currentIndex === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img 
                src={slide} 
                alt={`MetroSites Slide Layout ${idx + 1}`}
                className="w-full h-full object-cover object-center select-none"
              />
              {/* Subtle Vignette Gradient to anchor text details seamlessly overlaying image fields */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060A09] via-transparent to-black/30" />
            </div>
          ))}

          {/* Slider Directional Controls - Hidden on tiny touch devices, visible on hover for desktop */}
          <button 
            onClick={() => setCurrentIndex(currentIndex === 0 ? carouselSlides.length - 1 : currentIndex - 1)}
            className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-[#060A09]/70 hover:bg-[#2C423F] text-[#34D399] p-3 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 hidden md:block focus:outline-none backdrop-blur-md z-30 border border-[#2C423F]/40"
            aria-label="Previous Slide"
          >
            ←
          </button>
          <button 
            onClick={() => setCurrentIndex(currentIndex === carouselSlides.length - 1 ? 0 : currentIndex + 1)}
            className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-[#060A09]/70 hover:bg-[#2C423F] text-[#34D399] p-3 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 hidden md:block focus:outline-none backdrop-blur-md z-30 border border-[#2C423F]/40"
            aria-label="Next Slide"
          >
            →
          </button>

          {/* Central Progress Tracking Indicator Dots */}
          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2.5 z-30">
            {carouselSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                  currentIndex === idx ? 'w-8 bg-[#34D399]' : 'w-2 bg-white/20 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: VALUES & CAPABILITIES BENTO GRID */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative">
        <div className="absolute top-0 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-[#10B981]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
          <h2 className="text-xs font-black tracking-[0.25em] text-[#34D399] uppercase">
            Engineered For High-Performance
          </h2>
          <h3 className="text-2xl md:text-5xl font-black tracking-tight text-white">
            Why Learners Excel at <span className="text-[#34D399]">MetroSites</span>
          </h3>
          <p className="text-gray-400 text-base md:text-lg font-medium">
            We bridge core curriculum content with real-time digital classroom systems.
          </p>
        </div>

        {/* Feature Cards Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Feature 1 */}
          <div className="bg-[#111817] border border-[#2C423F]/30 hover:border-[#34D399]/40 p-6 md:p-8 rounded-2xl transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#2C423F]/50 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
              🖥️
            </div>
            <h4 className="text-xl font-bold text-white mb-3">20 Interactive Live Streams</h4>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Real-time online sessions featuring integrated virtual whiteboards, direct student question-and-answer channels, and file handouts.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[#111817] border border-[#34D399]/30 p-6 md:p-8 rounded-2xl relative shadow-[0_0_30px_rgba(16,185,129,0.02)]">
            <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#34D399] text-[#060A09] text-[10px] font-black px-3 py-0.5 rounded-full tracking-wider uppercase">
              Dual Track
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#2C423F] flex items-center justify-center text-2xl mb-6">
              📐
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Math + Physical Sciences</h4>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Unified revision pathways addressing the exact critical pressure points, algebraic formulas, and laboratory calculations found in exams.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-[#111817] border border-[#2C423F]/30 hover:border-[#34D399]/40 p-6 md:p-8 rounded-2xl transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#2C423F]/50 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
              📁
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Resource Vault Cloud</h4>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Gain one-click platform clearance to download structured summaries, mock examination workbooks, and deep-dive question keys.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: ACADEMIC CURRICULUM BREAKDOWN (GRADES 8 - 12) */}
      <section className="bg-[#0B1311] border-y border-[#2C423F]/20 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
            <div className="space-y-2">
              <h2 className="text-xs font-black tracking-widest text-[#34D399] uppercase">Syllabus Pathways</h2>
              <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight">Customized Grade Track Focus</h3>
            </div>
            <p className="text-gray-400 max-w-md text-sm md:text-base leading-relaxed">
              Every class is closely mapped to National CAPS guidelines, targeting explicit mid-year preparation metrics.
            </p>
          </div>

          {/* Horizontal Level Tracks */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Tier 1 */}
            <div className="bg-[#070C0B] p-6 md:p-8 rounded-2xl border border-[#2C423F]/30 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-[#94A3B8] tracking-widest uppercase block">Phase 01 // Junior High</span>
                <h4 className="text-xl md:text-2xl font-extrabold text-white">Grades 8 &amp; 9 Track</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Rebuilding fundamental confidence through simple algebraic functions, equations, arithmetic logic, and introduction to physical science concepts.
                </p>
              </div>
              <div className="pt-4 border-t border-[#2C423F]/20 flex items-center text-xs font-bold text-[#34D399] space-x-2">
                <span className="animate-pulse">●</span>
                <span>Holiday Core Foundations Active</span>
              </div>
            </div>

            {/* Tier 2 */}
            <div className="bg-[#070C0B] p-6 md:p-8 rounded-2xl border border-[#34D399]/40 flex flex-col justify-between space-y-6 relative shadow-[0_10px_30px_rgba(52,211,153,0.03)]">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-[#34D399] tracking-widest uppercase block">Phase 02 // Intermediate</span>
                <h4 className="text-xl md:text-2xl font-extrabold text-white">Grades 10 &amp; 11 Track</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Navigating complex trigonometry, exponential graphs, kinematics, and chemical bonding principles with step-by-step problem-solving drill templates.
                </p>
              </div>
              <div className="pt-4 border-t border-[#2C423F]/20 flex items-center text-xs font-bold text-[#34D399] space-x-2">
                <span className="animate-pulse">●</span>
                <span>Core Syllabus Optimization Active</span>
              </div>
            </div>

            {/* Tier 3 */}
            <div className="bg-[#070C0B] p-6 md:p-8 rounded-2xl border border-[#2C423F]/30 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-[#94A3B8] tracking-widest uppercase block">Phase 03 // Senior Matric</span>
                <h4 className="text-xl md:text-2xl font-extrabold text-white">Grade 12 Track</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  High-intensity trial examination preparation targeting calculus routines, analytical geometry structures, chemistry reactions, and momentum.
                </p>
              </div>
              <div className="pt-4 border-t border-[#2C423F]/20 flex items-center text-xs font-bold text-[#10B981] space-x-2">
                <span>★</span>
                <span>High-Mark Target Strategies Active</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INVESTMENT & ADMISSIONS CALL TO ACTION (CTA) */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-28 text-center relative">
        <div className="absolute inset-0 bg-[#34D399]/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="bg-gradient-to-br from-[#111817] to-[#0A1110] border border-[#2C423F] rounded-3xl p-6 md:p-16 space-y-6 md:space-y-8 relative overflow-hidden shadow-2xl">
          <div className="space-y-3 relative z-10">
            <span className="bg-[#2C423F] text-[#34D399] text-[10px] md:text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase inline-block">
              Limited Enrolments Open
            </span>
            <h3 className="text-2xl md:text-5xl font-black tracking-tight text-white">
              Complete Camp Package
            </h3>
          </div>

          <div className="py-2 relative z-10">
            <p className="text-4xl md:text-7xl font-black text-white tracking-tight">
              R850 <span className="text-sm md:text-2xl font-bold text-[#34D399] block sm:inline sm:ml-2">Total Investment</span>
            </p>
            <p className="text-gray-400 mt-4 text-xs md:text-base font-medium max-w-md mx-auto leading-relaxed">
              All 20 live classes, curriculum digital booklets, and playback resource vault rights are covered under this single fee. No surprise billing.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10 max-w-xl mx-auto">
            <a 
              href={campWhatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto bg-[#34D399] hover:bg-[#2bb481] text-[#060A09] font-black text-sm md:text-base px-6 md:px-8 py-4 rounded-xl transition-all duration-200 tracking-wide text-center shadow-lg shadow-[#34D399]/10"
            >
              Register on WhatsApp
            </a>
            <a
              href={campWhatsappUrl}
              target="_blank"
              rel="noreferrer" 
              className="w-full sm:w-auto bg-transparent border border-[#2C423F] hover:bg-[#111817] text-white font-bold text-sm md:text-base px-6 md:px-8 py-4 rounded-xl transition-all duration-200 text-center"
            >
              Request Camp Schedule
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}