import { memo } from 'react';

const skills = [
  'Landing Page',
  'Company Profile',
  'Toko Online',
  'Sistem Web Custom',
  'Pengelolaan Meta Ads',
];

const MarqueeBanner = memo(function MarqueeBanner() {
  return (
    <div className="relative z-20 bg-cyan-400 cursor-default select-none">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 py-4 md:py-5 flex flex-wrap justify-center md:justify-between items-center gap-3 md:gap-8 text-black">
        {skills.map((skill, index) => (
          <span key={skill} className="flex items-center gap-3 md:gap-8">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="text-sm sm:text-base md:text-lg font-black text-black/35"
              >
                |
              </span>
            )}
            <span className="text-sm sm:text-base md:text-lg font-black uppercase tracking-[0.16em]">
              {skill}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
});

export default MarqueeBanner;
