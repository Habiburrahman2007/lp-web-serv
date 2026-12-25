import { memo } from 'react';
import { ArrowUpRight, MessageCircle, FileText, PencilRuler, Rocket } from 'lucide-react';
import { Gsap } from '../utils/gsapAnimate';

const STEPS = [
  {
    title: 'Konsultasi',
    description: 'Diskusikan kebutuhan, tujuan bisnis, dan website yang kamu inginkan.',
    icon: MessageCircle,
  },
  {
    title: 'Penawaran',
    description: 'Penyerahan proposal yang berisi rancangan layanan, estimasi biaya, dan timeline pengerjaan.',
    icon: FileText,
  },
  {
    title: 'Pengerjaan',
    description: 'Desain dan website mulai dikerjakan sesuai scope yang disebutkan di proposal.',
    icon: PencilRuler,
  },
  {
    title: 'Publikasi',
    description: 'Website direview dulu oleh klien baru kemudian dipublikasikan dan siap digunakan oleh pelanggan.',
    icon: Rocket,
  },
];

const WorkProcessSection = memo(function WorkProcessSection() {
  return (
    <section id="work-process" className="w-full bg-navy text-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <Gsap.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl"
        >
          <div className="mb-8 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
            <h2 className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.18em] text-white/75">
              Alur Kerja
            </h2>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          <div className="relative">
            <div className="absolute bottom-10 left-[27px] top-10 w-px bg-white/15 sm:left-[35px] md:left-[51px]" />
            {STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <Gsap.div
                  key={step.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="relative grid grid-cols-[56px_1fr] gap-3 pb-5 sm:grid-cols-[72px_1fr] sm:gap-5 md:grid-cols-[104px_1fr] md:gap-8 md:pb-6"
                >
                  <div className="relative z-10 flex justify-start pt-5">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-navy bg-cyan-400 text-navy shadow-[0_8px_24px_rgba(56,189,248,0.22)] sm:h-18 sm:w-18 md:h-20 md:w-20">
                      <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2} />
                    </span>
                  </div>

                  <div className="group min-h-36 border border-white/15 bg-white/[0.04] px-5 py-5 shadow-[6px_6px_0_rgba(56,189,248,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-white/[0.07] hover:shadow-[8px_8px_0_rgba(56,189,248,0.18)] sm:px-6 md:grid md:grid-cols-[76px_1fr_auto] md:items-center md:gap-6 md:px-7 md:py-7">
                    <span className="font-mono text-[44px] font-black leading-none tracking-tighter text-white/10 transition-colors duration-300 group-hover:text-cyan-400/60 md:text-[56px]">
                      0{index + 1}
                    </span>

                    <div>
                      <h3 className="font-display text-xl font-black uppercase tracking-tight md:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/65 md:text-base">
                        {step.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="hidden h-5 w-5 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-400 md:block"
                      strokeWidth={1.8}
                    />
                  </div>
                </Gsap.div>
              );
            })}
          </div>
        </Gsap.div>
      </div>
    </section>
  );
});

export default WorkProcessSection;
