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
    <section className="w-full bg-[#FAF9F6] text-black overflow-hidden py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <Gsap.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-4 mb-12 md:mb-16"
        >
          <div className="w-8 h-[2px] bg-black" />
          <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.18em] md:tracking-[0.26em]">
            03. Benefitnya_Apa_Aja?
          </span>
          <div className="w-8 h-[2px] bg-black" />
        </Gsap.div>

        <Gsap.div
          ref={gridRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l-2 border-t-2 border-black"
        >
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            const isActive = activeIndex === index;
            return (
              <div
                key={benefit.title}
                className={`group/cell relative min-h-[220px] md:min-h-[280px] border-r-2 border-b-2 border-black p-5 md:p-7 flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:bg-[#0A0A0A] ${isActive ? '!bg-[#0A0A0A]' : ''}`}
              >
                <div className="flex justify-between items-start relative z-10">
                  <span className={`font-mono text-xs md:text-sm font-bold tracking-[0.16em] group-hover/cell:text-cyan-400 transition-colors ${isActive ? '!text-cyan-400' : ''}`}>
                    0{index + 1}
                  </span>
                  <Icon className={`w-6 h-6 md:w-8 md:h-8 group-hover/cell:text-cyan-400 transition-colors ${isActive ? '!text-cyan-400' : ''}`} strokeWidth={2} />
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className={`text-xl md:text-2xl font-black uppercase tracking-tight leading-[1.05] group-hover/cell:text-cyan-400 transition-colors ${isActive ? '!text-cyan-400' : ''}`}>
                    {benefit.title}
                  </h3>
                  <p className={`mt-3 border-l-2 border-black pl-3 text-xs md:text-sm leading-5 md:leading-6 text-black/70 group-hover/cell:border-cyan-400 group-hover/cell:text-white/80 transition-colors ${isActive ? '!border-cyan-400 !text-white/80' : ''}`}>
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
