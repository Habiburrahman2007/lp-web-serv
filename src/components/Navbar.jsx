import { useState, memo, useEffect } from 'react';
import { Gsap } from '../utils/gsapAnimate';
import { MessageCircle, ArrowDown, Globe2 } from 'lucide-react';
import Magnetic from './Magnetic';
import { exponentialEaseOut } from '../utils/easing';

const NAV_ITEMS = [
  { label: 'Tentang', sectionId: 'about-section' },
  { label: 'Proyek', sectionId: 'project-section' },
  { label: 'Preview', sectionId: 'preview-offer' },
  { label: 'Benefit', sectionId: 'preview-benefits' },
  { label: 'FAQ', sectionId: 'faq-section' },
];

const DARK_SECTION_IDS = ['project-section'];

const Navbar = memo(function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOnDarkSection, setIsOnDarkSection] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 50;
        setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

        const probeY = 44;
        const nextOnDark = DARK_SECTION_IDS.some((sectionId) => {
          const el = document.getElementById(sectionId);
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          return rect.top <= probeY && rect.bottom >= probeY;
        });
        setIsOnDarkSection((prev) => (prev === nextOnDark ? prev : nextOnDark));

        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollTo = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (window.lenisInstance && typeof window.lenisInstance.scrollTo === 'function') {
      window.lenisInstance.scrollTo(target, {
        offset: -24,
        duration: 1.5,
        easing: exponentialEaseOut
      });
      return;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full p-4 md:p-6 flex justify-between items-center z-50 pointer-events-none transition-all duration-500`}>
      {/* ── Logo ── */}
      <Magnetic>
        <div
          onClick={() => {
            if (window.lenisInstance && typeof window.lenisInstance.scrollTo === 'function') {
              window.lenisInstance.scrollTo(0, {
                duration: 1.5,
                easing: exponentialEaseOut
              });
              return;
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`group pointer-events-auto h-10 w-[142px] px-3 md:w-auto md:h-auto md:px-5 md:py-2.5 flex items-center justify-center gap-1.5 md:gap-2 rounded-full backdrop-blur-md border transition-all duration-500 cursor-pointer ${isOnDarkSection ? 'bg-black/25 border-white/25 shadow-[0_8px_24px_rgba(0,0,0,0.22)]' : scrolled ? 'bg-white/80 border-black/5 shadow-[0_8px_32px_rgba(0,0,0,0.04)]' : 'bg-transparent border-transparent'}`}
        >

          <Globe2 size={16} strokeWidth={2.2} className={`shrink-0 md:hidden ${isOnDarkSection ? 'text-white' : 'text-black'}`} />
          <span className={`text-[10px] md:text-sm font-black tracking-[0.1em] md:tracking-[0.16em] lg:tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-300 ${isOnDarkSection ? 'text-white' : 'text-black'}`}>
            Spesialis Website
          </span>
        </div>
      </Magnetic>

      {/* ── Mobile WhatsApp CTA ── */}
      <div className="lg:hidden pointer-events-auto relative z-50">
        <button
          type="button"
          onClick={() => scrollTo('consultation-form')}
          aria-label="Isi formulir konsultasi"
          className={`h-10 w-[142px] px-3 flex items-center justify-center gap-1.5 rounded-full backdrop-blur-md border text-[10px] font-bold uppercase tracking-[0.08em] whitespace-nowrap transition-all duration-300 ${isOnDarkSection ? 'bg-white text-black border-white/25' : 'bg-cyan-400 text-black border-cyan-400'}`}
        >
          <MessageCircle size={17} strokeWidth={2.2} />
          <span>Konsultasi</span>
        </button>
      </div>

      {/* ── Desktop Menu (Floating Capsule with Gliding Pill) ── */}
      <div className={`hidden lg:flex items-center pointer-events-auto absolute left-1/2 -translate-x-1/2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? 'top-6 scale-100' : 'top-8 scale-105'}`}>
        <div className={`flex items-center p-1.5 backdrop-blur-xl border shadow-[0_12px_40px_rgba(0,0,0,0.06)] rounded-full relative transition-colors duration-500 ${isOnDarkSection ? 'bg-black/25 border-white/25' : 'bg-white/70 border-black/5'}`}>
          {NAV_ITEMS.map((item, index) => (
            <Magnetic key={item.sectionId}>
              <button
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => scrollTo(item.sectionId)}
                className={`relative px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] md:tracking-[0.16em] transition-colors ${isOnDarkSection ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}`}
              >
                <span className="relative z-10">{item.label}</span>
                {hoveredIndex === index && (
                  <Gsap.div
                    layoutId="navbar-pill"
                    className={`absolute inset-0 rounded-full z-0 ${isOnDarkSection ? 'bg-white/10' : 'bg-black/5'}`}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            </Magnetic>
          ))}
        </div>
      </div>

      {/* ── Desktop Right (Premium CTA) ── */}
      <div className="hidden lg:flex pointer-events-auto">
        <Magnetic>
          <button
            onClick={() => scrollTo('consultation-form')}
            className={`group relative overflow-hidden flex items-center gap-3 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] md:tracking-[0.16em] hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-500 ${isOnDarkSection ? 'bg-white text-black' : 'bg-black text-white'}`}
          >
            {/* Core Label */}
            <span className="relative z-10 pl-2">Isi Formulir</span>

            {/* Glowing Icon Container */}
            <div className="relative z-10 w-7 h-7 bg-cyan-400 rounded-full flex items-center justify-center text-black group-hover:scale-110 transition-transform duration-300">
              <ArrowDown size={14} strokeWidth={2.5} className="group-hover:translate-y-0.5 transition-transform duration-300" />
            </div>
          </button>
        </Magnetic>
      </div>

    </nav>
  );
});

export default Navbar;
