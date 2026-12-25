import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Gsap } from '../utils/gsapAnimate';

const STEPS = [
  {
    title: 'Konsultasi',
    description: 'Diskusikan kebutuhan, tujuan bisnis, dan website yang kamu inginkan.',
  },
  {
    title: 'Penawaran',
    description: 'Dapatkan rancangan layanan, estimasi biaya, dan timeline pengerjaan.',
  },
  {
    title: 'Pengerjaan',
    description: 'Desain dan website dikembangkan sesuai fitur serta identitas bisnismu.',
  },
  {
    title: 'Publikasi',
    description: 'Website direview, dipublikasikan, dan siap digunakan oleh pelanggan.',
  },
];

const WorkProcessSection = memo(function WorkProcessSection() {
  return (
    <section id="work-process" className="w-full bg-off-white text-navy py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <Gsap.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl ml-auto"
        >
          <div className="mb-8 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-blue shrink-0" />
            <h2 className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.18em]">
              Cara Kerja
            </h2>
            <div className="h-px flex-1 bg-navy/15" />
          </div>

          <div className="border-t border-navy/15">
          {STEPS.map((step, index) => {
            return (
              <div
                key={step.title}
                className="group grid grid-cols-[56px_1fr] sm:grid-cols-[72px_1fr] md:grid-cols-[112px_1fr] gap-4 md:gap-8 border-b border-navy/15 py-6 md:py-8"
              >
                <span className="font-mono text-xs md:text-sm font-bold tracking-[0.12em] text-navy/35">
                  0{index + 1}
                </span>

                <div className="grid sm:grid-cols-[minmax(180px,0.65fr)_1fr_auto] gap-3 sm:gap-6 items-start">
                  <h3 className="font-display text-xl md:text-2xl font-black uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base leading-6 text-navy/65">
                    {step.description}
                  </p>
                  <ArrowUpRight
                    className="hidden sm:block h-5 w-5 text-navy/25 transition-colors"
                    strokeWidth={1.8}
                  />
                </div>
              </div>
            );
          })}
          </div>
        </Gsap.div>
      </div>
    </section>
  );
});

export default WorkProcessSection;
