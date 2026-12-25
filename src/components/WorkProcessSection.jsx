import { memo } from 'react';
import { MessageCircle, FileText, Code2, Rocket } from 'lucide-react';
import { Gsap } from '../utils/gsapAnimate';

const STEPS = [
  {
    title: 'Konsultasi',
    description: 'Diskusikan kebutuhan, tujuan bisnis, dan website yang kamu inginkan.',
    icon: MessageCircle,
  },
  {
    title: 'Penawaran',
    description: 'Dapatkan rancangan layanan, estimasi biaya, dan timeline pengerjaan.',
    icon: FileText,
  },
  {
    title: 'Pengerjaan',
    description: 'Desain dan website dikembangkan sesuai fitur serta identitas bisnismu.',
    icon: Code2,
  },
  {
    title: 'Publikasi',
    description: 'Website direview, dipublikasikan, dan siap digunakan oleh pelanggan.',
    icon: Rocket,
  },
];

const WorkProcessSection = memo(function WorkProcessSection() {
  return (
    <section id="work-process" className="w-full bg-navy text-off-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <Gsap.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-14"
        >
          <p className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
            Cara Kerja
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-[0.95] tracking-tight">
            Alur Pengerjaan Website
          </h2>
        </Gsap.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Gsap.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative border-t border-white/15 py-6 md:p-6 lg:min-h-[230px]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    0{index + 1}
                  </span>
                  <Icon className="h-6 w-6 text-cyan-400" strokeWidth={1.8} />
                </div>
                <h3 className="mt-8 font-display text-xl font-black uppercase tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  {step.description}
                </p>
              </Gsap.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default WorkProcessSection;
