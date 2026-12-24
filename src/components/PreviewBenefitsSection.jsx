import { memo } from 'react';
import { Smartphone, MessageCircle, Search, Palette } from 'lucide-react';
import { Gsap, useGsapInView } from '../utils/gsapAnimate';
import { useRef, useState, useEffect } from 'react';

const BENEFITS = [
  {
    title: 'Responsif di Semua Perangkat',
    desc: 'Website tampil optimal di smartphone, tablet, maupun desktop sehingga pengunjung nyaman mengakses informasi bisnis.',
    icon: Smartphone,
  },
  {
    title: 'Terhubung Langsung ke WhatsApp',
    desc: 'Permudah calon pelanggan bertanya, meminta penawaran, hingga melakukan pemesanan melalui WhatsApp.',
    icon: MessageCircle,
  },
  {
    title: 'SEO Dasar untuk Google',
    desc: 'Struktur website dioptimalkan agar lebih mudah dipahami mesin pencari dan memiliki fondasi untuk ditemukan melalui Google.',
    icon: Search,
  },
  {
    title: 'Desain Profesional & Eksklusif',
    desc: 'Tampilan website disesuaikan dengan karakter bisnis agar terlihat lebih terpercaya dan memiliki identitas visual yang kuat.',
    icon: Palette,
  },
];

const PreviewBenefitsSection = memo(function PreviewBenefitsSection() {
  const gridRef = useRef(null);
  const isInView = useGsapInView(gridRef, { once: true, amount: 0.15 });
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!isInView) return undefined;

    let currentIndex = 0;
    const interval = setInterval(() => {
      setActiveIndex(currentIndex);
      currentIndex += 1;
      if (currentIndex > BENEFITS.length) {
        clearInterval(interval);
        setTimeout(() => setActiveIndex(-1), 700);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section className="w-full bg-[#0A0A0A] text-white overflow-hidden py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <Gsap.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-10 md:mb-12"
        >
          <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.18em] md:tracking-[0.26em] text-cyan-400">
            03. 4 Benefit yang Direkomendasikan
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </Gsap.div>

        <Gsap.div
          ref={gridRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="divide-y divide-white/10 border-t border-white/10"
        >
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            const isActive = activeIndex === index;
            return (
              <div
                key={benefit.title}
                className={`group/cell relative grid grid-cols-[44px_1fr] md:grid-cols-[64px_1fr] gap-4 md:gap-6 py-7 md:py-8 transition-colors duration-500 ${isActive ? 'bg-white/[0.025]' : ''}`}
              >
                <span className="sr-only">0{index + 1}</span>
                <Icon className="w-6 h-6 md:w-8 md:h-8 text-white mt-1" strokeWidth={1.8} />

                <div className="relative z-10">
                  <h3 className="text-[17px] md:text-xl font-bold tracking-tight leading-[1.15] text-white">
                    {index + 1}. {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base leading-6 md:leading-7 text-white/75">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </Gsap.div>
      </div>
    </section>
  );
});

export default PreviewBenefitsSection;
