import { memo } from 'react';
import { Gsap } from '../utils/gsapAnimate';
import { ArrowUpRight } from 'lucide-react';

const TikTokIcon = ({ size = 17, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M16.6 5.82A4.78 4.78 0 0 1 15.54 2h-3.09v13.4a2.59 2.59 0 1 1-2.59-2.59c.26 0 .51.04.75.11V10.3a5.7 5.7 0 1 0 4.93 5.64V9.09a7.9 7.9 0 0 0 4.61 1.47V7.5a4.78 4.78 0 0 1-3.55-1.68Z" />
  </svg>
);

/* ─────────────────────────────────────────
   Main Component
   ───────────────────────────────────────── */
const AboutSection = memo(function AboutSection() {
  return (
    <section id="about-section" className="py-20 md:py-28 w-full relative bg-navy text-off-white overflow-hidden">

      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute right-0 top-1/4 w-[520px] h-[520px] bg-cyan-300/[0.07] rounded-full blur-[110px]" />
        <div className="absolute -left-24 bottom-0 w-[380px] h-[380px] bg-black/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1380px] mx-auto px-5 md:px-12 relative z-10">

        {/* ── Section Label ── */}
        <Gsap.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16 md:mb-20"
        >
          <span className="w-[6px] h-[6px] rounded-full bg-cyan-500 shrink-0" />
          <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.24em] text-white/75">
            Siapa Aku?
          </span>
          <div className="flex-1 h-px bg-white/[0.12]" />
        </Gsap.div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 lg:gap-14 items-center">

          {/* ══════════════════════════════
              LEFT COLUMN — Image & Meta
              ══════════════════════════════ */}
          <Gsap.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-[220px] h-[220px] sm:w-[240px] sm:h-[240px]">
              <div className="absolute inset-[-8px] rounded-full border border-cyan-400/25" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/[0.10] bg-white/[0.03] group">
                <picture>
                  <source srcSet="/pp-about.webp" type="image/webp" />
                  <img
                    src="/pp-about.webp"
                    alt="Muhammad Habiburrahman"
                    width="600"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </picture>
              </div>
            </div>
          </Gsap.div>

          {/* ══════════════════════════════
              RIGHT COLUMN — Content
              ══════════════════════════════ */}
          <div className="flex flex-col">

            {/* Bio */}
            <Gsap.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14, duration: 0.75, ease: 'easeOut' }}
              className="text-center lg:text-left"
            >
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                Muhammad Habiburrahman Al-Arif
              </h2>
              <p className="mt-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
                Partner Digital Bisnis Kamu
              </p>
              <p className="mt-3 w-full max-w-3xl mx-auto lg:mx-0 text-sm md:text-base font-light text-white/65 leading-7">
                Aku seorang pengembang website yang membantu bisnis membangun identitas digitalnya melalui website profesional.
                <span className="block">Setiap bisnis memiliki kebutuhan digital yang berbeda.</span>
                <span className="block">Karena itu, setiap website aku rancang berdasarkan karakter dan kebutuhan bisnis, bukan sekadar menggunakan template yang sama untuk semua klien.</span>
              </p>
              <a
                href="https://www.tiktok.com/@habibdotcom"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-3 rounded-full bg-cyan-400 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-white"
              >
                <TikTokIcon size={17} />
                Lihat TikTok
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </a>
            </Gsap.div>

          </div>
        </div>
      </div>

    </section>
  );
});

export default AboutSection;
