import { Gsap } from "../../utils/gsapAnimate";
import { ArrowUpRight, Github, Globe } from "lucide-react";

// Helper: inject Cloudinary automatic format & quality + width
function cloudinarySrc(originalUrl, width) {
  try {
    if (!originalUrl || typeof originalUrl !== 'string') return originalUrl;
    if (!originalUrl.includes('/upload/')) return originalUrl;
    // Avoid double-injecting transforms
    if (originalUrl.includes('f_auto') || originalUrl.includes('q_auto')) return originalUrl;
    return originalUrl.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
  } catch {
    return originalUrl;
  }
}

export default function ProjectCaseLayout({
  project,
  onClose,
  closeLabel = "Kembali ke Beranda",
  preFeatureSection,
  mode,
}) {
  return (
    <div className={`bg-[#FAF9F6] text-black font-sans selection:bg-cyan-400 selection:text-black overflow-x-hidden ${mode === 'page' ? 'min-h-screen' : 'h-full flex flex-col'}`}>

      {/* ── Sticky header ─────────────────────── */}
      <div className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-5 md:py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase font-bold tracking-[0.12em] md:tracking-[0.16em] text-black/40 flex items-center gap-2">
              {project.category}
            </span>
            <span className="font-mono text-[10px] uppercase font-bold tracking-[0.12em] md:tracking-[0.16em] text-black/30 border-l border-black/20 pl-3">
              {project.year}
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2 text-xs md:text-sm font-bold tracking-wide uppercase hover:bg-black hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <ArrowUpRight className="rotate-[225deg]" size={16} />
            {closeLabel}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* ── Hero Section ──────────────────────── */}
        <section className="max-w-4xl mx-auto text-center flex flex-col items-center px-4 sm:px-6 md:px-10 pt-12 md:pt-20 pb-10 md:pb-12">
          <p className="font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-[0.18em] md:tracking-[0.26em] text-black/40 mb-4">
            Studi Kasus Proyek
          </p>

          <Gsap.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tighter text-black mb-6"
          >
            {project.title.split(' ').map((word, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? "text-transparent" : ""} style={i === arr.length - 1 ? { WebkitTextStroke: '2px black' } : {}}>
                {word}{i !== arr.length - 1 ? ' ' : ''}
              </span>
            ))}
          </Gsap.h1>

          <Gsap.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0"
          >
            {project.links?.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer"
                className="bg-cyan-400 text-black px-8 py-3.5 font-bold uppercase text-xs tracking-wider hover:bg-black hover:text-white transition-all duration-300 rounded-[2px] flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto">
                <Globe size={16} /> Lihat Langsung
              </a>
            )}
            {project.links?.repo && (
              <a href={project.links.repo} target="_blank" rel="noreferrer"
                className="bg-black/5 text-black px-8 py-3.5 font-bold uppercase text-xs tracking-wider border border-transparent hover:border-black/20 transition-all duration-300 rounded-[2px] flex items-center justify-center gap-2 w-full sm:w-auto">
                <Github size={16} /> Repositori
              </a>
            )}
          </Gsap.div>
        </section>

        {/* ── Main Cover Image ──────────────────────── */}
        {project.heroImg && (
          <section className="px-4 sm:px-6 md:px-10 pb-12 md:pb-16">
            <Gsap.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl mx-auto border border-black/5 p-2 bg-white rounded-lg shadow-sm"
            >
              <div className="w-full bg-neutral-100/50 rounded-[4px] overflow-hidden aspect-video relative flex items-center justify-center border border-black/5">
                <img
                  src={cloudinarySrc(project.heroImg, 1200)}
                  srcSet={[
                    cloudinarySrc(project.heroImg, 600) + ' 600w',
                    cloudinarySrc(project.heroImg, 900) + ' 900w',
                    cloudinarySrc(project.heroImg, 1200) + ' 1200w',
                  ].join(', ')}
                  sizes="(max-width: 768px) 100vw, 1152px"
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            </Gsap.div>
          </section>
        )}

        <section className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 pb-16 md:pb-24">
          {preFeatureSection}

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 border-t border-black/10 pt-16">
            {project.needs && (
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-black/40 mb-5 flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-black/20" /> Kebutuhan
                </h2>
                <p className="text-base leading-7 text-black/75">{project.needs}</p>
              </div>
            )}

            {project.solution && (
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-black/40 mb-5 flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-black/20" /> Solusi
                </h2>
                <p className="text-base leading-7 text-black/75">{project.solution}</p>
              </div>
            )}
          </div>

          {project.features?.length > 0 && (
            <div className="mt-16 border-t border-black/10 pt-16">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-black/40 mb-6 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-black/20" /> Fitur
              </h2>
              <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
                {project.features.map((feature) => (
                  <div key={feature} className="flex gap-4 border-b border-black/[0.07] pb-4">
                    <span className="mt-1.5 shrink-0 block w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                    <span className="text-base leading-relaxed text-black/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(project.preview || project.links?.live) && (
            <div className="mt-16 border-t border-black/10 pt-16">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-black/40 mb-5 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-black/20" /> Preview
              </h2>
              {project.preview && <p className="text-base leading-7 text-black/75">{project.preview}</p>}
            </div>
          )}

          {project.links?.live && (
            <div className="mt-16 border-t border-black/10 pt-16">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-black/40 mb-5 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-black/20" /> Aksi
              </h2>
              <a href={project.links.live} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-cyan-400 hover:text-black transition-colors">
                <Globe size={16} /> Lihat Website
              </a>
            </div>
          )}

          {project.showSocialProof && (
            <div className="mt-16 border-t border-black/10 pt-16">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-black/40 mb-6 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-black/20" /> Social Proof
              </h2>
              {project.socialProof?.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.socialProof.map((proof, index) => (
                    <figure key={proof.src} className="overflow-hidden rounded-lg border border-black/10 bg-white p-2">
                      <img src={proof.src} alt={proof.alt || `Screenshot percakapan klien ${index + 1}`} loading="lazy" className="w-full h-auto rounded" />
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="aspect-[4/3] rounded-lg border border-dashed border-black/15 bg-black/[0.025] flex items-center justify-center text-xs font-mono uppercase tracking-[0.14em] text-black/35">
                      Screenshot Chat {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
