import { memo, useState } from 'react';
import { ChevronDown, Send } from 'lucide-react';

const FAQS = [
  {
    question: 'Berapa biaya jasa pembuatan website?',
    answer: 'Biaya pembuatan website menyesuaikan jenis, desain, dan fitur yang dibutuhkan. Umumnya harganya start di 1,2 jutaan aja.',
  },
  {
    question: 'Harga udah include apa aja?',
    answer: '',
  },
  {
    question: 'Berapa lama proses pembuatan website?',
    answer: 'Proses pengerjaan website membutuhkan waktu sekitar 7–14 hari kerja, tergantung kompleksitas dan kelengkapan materi yang diberikan.',
  },
];

const FAQContactSection = memo(function FAQContactSection() {
  const [openFaq, setOpenFaq] = useState(-1);
  const [submissionStatus, setSubmissionStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const form = event.currentTarget;
    setSubmissionStatus('sending');

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(formData.get('name') || '').trim(),
          whatsapp: String(formData.get('whatsapp') || '').trim(),
          businessType: String(formData.get('businessType') || '').trim(),
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Gagal mengirim formulir.');
      }

      form.reset();
      setSubmissionStatus('success');
    } catch (error) {
      console.error('Gagal mengirim formulir konsultasi:', error);
      setSubmissionStatus('error');
    }
  };

  return (
    <section id="faq-section" className="pt-12 pb-16 md:pt-16 md:pb-20 w-full relative bg-off-white text-navy overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute left-0 top-24 w-[420px] h-[420px] bg-cyan-300/[0.08] rounded-full blur-[110px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 relative z-10">
        <div className="flex items-center gap-3 mb-14 md:mb-16">
          <span className="w-[6px] h-[6px] rounded-full bg-cyan-500 shrink-0" />
          <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.24em] text-navy/70">
            FAQ & Konsultasi
          </span>
          <div className="flex-1 h-px bg-navy/[0.12]" />
        </div>

        <div className="grid xl:grid-cols-[0.85fr_1.15fr] gap-10 xl:gap-16 items-start">
          <div>
            <h2 className="text-[34px] sm:text-[46px] lg:text-[56px] font-black uppercase tracking-[-0.03em] leading-[0.95] text-navy">
              Pertanyaan
              <br />
              <span className="text-navy/35">Sebelum Mulai.</span>
            </h2>

            <div className="mt-8 border-t border-navy/[0.12]">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question} className="border-b border-navy/[0.12]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="w-full py-5 md:py-6 flex items-center justify-between gap-5 text-left"
                    >
                      <span className="font-bold text-[15px] md:text-[17px] text-navy">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-navy/45 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-600' : ''}`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm md:text-[15px] leading-7 text-navy/65">
                        {index === 0 ? (
                          <p>
                            Biaya pembuatan website menyesuaikan jenis, desain, dan fitur yang dibutuhkan. Umumnya harganya start di <strong className="font-semibold text-navy">1,2 jutaan</strong>.
                          </p>
                        ) : index === 1 ? (
                          <ul className="space-y-2 list-disc pl-5 marker:text-cyan-400">
                            <li>Gratis domain (.com atau pilihan lain) + hosting 1 tahun</li>
                            <li>Implementasi fitur sesuai kesepakatan.</li>
                            <li>Bantuan proses publikasi website.</li>
                            <li>Maintenance dan garansi selama beberapa bulan.</li>
                          </ul>
                        ) : (
                          <p>{faq.answer}</p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-navy/[0.10] bg-white rounded-[6px] p-5 sm:p-7 md:p-8 shadow-[6px_6px_0_rgba(16,28,44,0.08)]">
            <div className="mb-7">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-navy">
                Rencanakan Kebutuhan Digital untuk bisnismu
              </h2>
              <p className="mt-3 text-sm leading-6 text-navy/60">
                Isi detail singkat agar aku dapat memahami kebutuhan bisnismu.
              </p>
            </div>

            <form id="consultation-form" onSubmit={handleSubmit} className="scroll-mt-24 space-y-7">
              <div>
                <label htmlFor="consultation-name" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-navy/75 mb-2.5">
                  Nama
                </label>
                <input
                  id="consultation-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Masukkan nama kamu"
                  className="w-full h-12 md:h-14 border border-navy/[0.16] bg-off-white px-4 text-sm text-navy placeholder:text-navy/35 outline-none transition-colors focus:border-cyan-600 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label htmlFor="consultation-whatsapp" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-navy/75 mb-2.5">
                  Nomor WhatsApp
                </label>
                <input
                  id="consultation-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="Contoh: 081234567890"
                  className="w-full h-12 md:h-14 border border-navy/[0.16] bg-off-white px-4 text-sm text-navy placeholder:text-navy/35 outline-none transition-colors focus:border-cyan-600 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label htmlFor="business-type" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-navy/75 mb-2.5">
                  Bisnis Kamu di Bidang Apa?
                </label>
                <input
                  id="business-type"
                  name="businessType"
                  type="text"
                  required
                  placeholder="Contoh: UMKM kuliner, toko online, properti"
                  className="w-full h-12 md:h-14 border border-navy/[0.16] bg-off-white px-4 text-sm text-navy placeholder:text-navy/35 outline-none transition-colors focus:border-cyan-600 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              {submissionStatus !== 'idle' && (
                <p
                  role={submissionStatus === 'error' ? 'alert' : 'status'}
                  className={`border px-4 py-3 text-sm leading-6 ${
                    submissionStatus === 'error'
                      ? 'border-red-400/60 bg-red-400/10 text-red-800'
                      : 'border-cyan-400/60 bg-cyan-400/10 text-navy/80'
                  }`}
                >
                  {submissionStatus === 'sending' && 'Mengirim formulir...'}
                  {submissionStatus === 'success' && 'Terima kasih! Data konsultasi berhasil dikirim.'}
                  {submissionStatus === 'error' && 'Formulir gagal dikirim. Silakan coba lagi beberapa saat.'}
                </p>
              )}

              <button
                type="submit"
                disabled={submissionStatus === 'sending'}
                className="group w-full sm:w-auto min-w-[210px] h-12 md:h-14 bg-cyan-400 text-navy px-6 flex items-center justify-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-cyan-300 hover:text-navy transition-colors"
              >
                {submissionStatus === 'sending' ? 'Mengirim...' : 'Kirim Formulir'}
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
});

export default FAQContactSection;
