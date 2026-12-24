import { memo } from 'react';
import { Gsap } from '../utils/gsapAnimate';

const skills = [
  'Landing Page',
  'Company Profile',
  'Toko Online',
  'Sistem Custom',
];

const skillPairs = [
  ['Landing Page', 'Company Profile'],
  ['Toko Online', 'Sistem Custom'],
];

const MarqueeBanner = memo(function MarqueeBanner() {
  return (
    <Gsap.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 bg-cyan-400 cursor-default select-none"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 py-4 md:py-5 text-black">
        <div className="md:hidden flex flex-col items-center gap-y-3">
          {skillPairs.map((pair) => (
            <div
              key={pair.join('-')}
              className="flex items-center justify-center"
            >
            {pair.map((skill, pairIndex) => (
              <span
                key={skill}
                className="contents"
              >
                {pairIndex > 0 && (
                  <span
                    aria-hidden="true"
                    className="inline-flex mx-3 text-sm font-black text-black/35"
                  >
                    |
                  </span>
                )}
                <span className="text-sm sm:text-base font-black uppercase tracking-[0.16em]">
                  {skill}
                </span>
              </span>
            ))}
            </div>
          ))}
        </div>

        <div className="hidden md:grid md:grid-cols-4 md:items-center">
          {skills.map((skill, index) => (
            <span
              key={skill}
              className="relative flex items-center justify-center"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-black text-black/35"
                >
                  |
                </span>
              )}
              <span className="text-lg font-black uppercase tracking-[0.16em]">
                {skill}
              </span>
            </span>
          ))}
        </div>
      </div>
    </Gsap.div>
  );
});

export default MarqueeBanner;
