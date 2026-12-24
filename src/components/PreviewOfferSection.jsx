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
    <section id="preview-offer" className="w-full bg-cyan-400 text-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 py-16 md:py-24">
        <Gsap.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-[1fr_auto] gap-10 items-end"
        >
          <div>
            <div className="flex items-center gap-3 mb-7">
              <PenTool size={18} strokeWidth={2} />
              <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.22em]">
                03. Penawaran_Utama
              </span>
            </div>
            <h2 className="text-[clamp(2.5rem,7vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] max-w-5xl">
              Preview Desain Website Gratis
            </h2>
            <p className="mt-6 max-w-2xl text-base md:text-lg leading-7 md:leading-8 font-medium text-black/70">
              Ceritakan kebutuhan bisnis Anda. Saya akan buatkan gambaran desain website secara gratis sebelum Anda memutuskan untuk melanjutkan.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToForm}
            className="group min-h-16 lg:min-w-[260px] flex items-center justify-between gap-6 bg-black text-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-black transition-colors"
          >
            Minta Preview Gratis
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </Gsap.div>
      </div>
    </section>
  );
});

export default PreviewOfferSection;
