import { memo } from 'react';
import { ArrowUpRight, PenTool } from 'lucide-react';
import { Gsap } from '../utils/gsapAnimate';
import { exponentialEaseOut } from '../utils/easing';

const PreviewOfferSection = memo(function PreviewOfferSection() {
  const scrollToForm = () => {
    const target = document.getElementById('consultation-form');
    if (window.lenisInstance && typeof window.lenisInstance.scrollTo === 'function') {
      window.lenisInstance.scrollTo(target, { offset: -24, duration: 1.5, easing: exponentialEaseOut });
      return;
    }
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside id="preview-offer" className="w-full bg-cyan-400 text-navy overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 py-8 md:py-10">
        <Gsap.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-[1fr_auto] gap-6 items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/35 px-3 py-2 mb-4">
              <PenTool size={15} strokeWidth={2} />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.12em]">
                Belum yakin ingin membuat website? It&apos;s ok, aku bisa bantu buatkan...
              </span>
            </div>
            <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] font-black uppercase leading-[0.95] tracking-[-0.035em] max-w-5xl">
              Preview Desain{' '}
              <span className="rough-highlight">
                Gratis
                <svg
                  className="rough-highlight__stroke"
                  viewBox="0 0 190 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M4 11.5C48 7.8 114 9.2 184 6.8" />
                  <path d="M8 13.8C55 10.4 112 13.2 178 10.8" />
                  <path d="M2 8.2C49 5.7 126 7.1 186 4.8" />
                </svg>
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm md:text-base leading-6 md:leading-7 font-medium text-black/70">
              Ceritakan kebutuhan bisnismu. Aku akan buatkan gambaran desain website secara gratis sebelum kamu memutuskan untuk melanjutkan.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToForm}
            className="group min-h-14 lg:min-w-[220px] flex items-center justify-between gap-5 bg-black text-white px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-white hover:text-black transition-colors"
          >
            Minta Preview Gratis
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </Gsap.div>
      </div>
    </aside>
  );
});

export default PreviewOfferSection;
