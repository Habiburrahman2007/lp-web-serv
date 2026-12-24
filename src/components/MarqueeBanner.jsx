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
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 py-4 md:py-5 grid grid-cols-2 md:flex md:flex-wrap md:justify-between items-center gap-y-3 md:gap-8 text-black">
        {skills.map((skill, index) => (
          <span
            key={skill}
            className={`flex items-center justify-center md:justify-start gap-3 md:gap-8 ${index === skills.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="hidden md:inline text-sm sm:text-base md:text-lg font-black text-black/35"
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
