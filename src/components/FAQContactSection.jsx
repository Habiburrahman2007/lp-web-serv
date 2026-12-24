import { memo, useState } from 'react';
import { ChevronDown, Send } from 'lucide-react';
import { Gsap, GsapPresence } from '../utils/gsapAnimate';

const FAQS = [
  {
    question: 'Berapa biaya jasa website atau pengelolaan Meta Ads?',
    answer: 'Biaya pembuatan website menyesuaikan jenis, desain, dan fitur yang dibutuhkan. Biaya pengelolaan Meta Ads dibahas berdasarkan cakupan kampanye. Anggaran belanja iklan dibicarakan terpisah.',
  },
  {
    question: 'Berapa lama proses pembuatan website?',
    answer: 'Proses pengerjaan website membutuhkan waktu sekitar 7–14 hari kerja, tergantung kompleksitas dan kelengkapan materi yang diberikan. Jadwal mulai iklan menyesuaikan kesiapan materi dan akun iklan.',
  },
  {
    question: 'Apakah website bisa disesuaikan dengan kebutuhan bisnis?',
    answer: 'Tentu. Desain dan fitur dapat disesuaikan dengan identitas brand serta kebutuhan bisnis Anda.',
  },
  {
    question: 'Apakah website mendapatkan garansi dan maintenance?',
    answer: 'Ya, tersedia garansi dan dukungan maintenance setelah website selesai dikerjakan. Ruang lingkup, durasi, dan ketentuannya akan dijelaskan sebelum pengerjaan dimulai.',
  },
  {
    question: 'Bagaimana cara mulai menggunakan jasa saya?',
    answer: 'Pilih layanan yang dibutuhkan dan isi formulir konsultasi. Rangkuman kebutuhan Anda akan disiapkan untuk dikirim melalui WhatsApp. Setelah itu, kita bahas kebutuhan, rekomendasi, cakupan pekerjaan, dan penawaran.',
  },
];

const SERVICE_TYPES = [
  'Pembuatan Website',
  'Pengelolaan Meta Ads',
  'Website dan Meta Ads',
];

const BUSINESS_TYPES = [
  'UMKM / Bisnis Lokal',
  'Perusahaan / Corporate',
  'Jasa Profesional',
  'Properti / Hospitality',
  'Toko Online / Retail',
  'Pendidikan / Kursus',
  'Travel / Pariwisata',
  'Lainnya',
];

const WEBSITE_TYPES = [
  'Company Profile',
  'Landing Page',
  'Katalog Produk',
  'Website Toko Online',
  'Website Portofolio',
  'Website Reservasi',
  'Sistem Web Custom',
  'Belum tahu, ingin konsultasi dahulu',
];

const BUDGETS = [
  'Di bawah Rp1.200.000',
  'Rp1.200.000 – Rp2.000.000',
  'Rp2.000.000 – Rp5.000.000',
  'Di atas Rp5.000.000',
  'Belum menentukan anggaran',
];

const FAQContactSection = memo(function FAQContactSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [serviceType, setServiceType] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const recipientNumber = '6289607045476';
    const websiteType = formData.get('websiteType') || 'Belum ditentukan / tidak diperlukan';
    const message = [
      'Halo, saya ingin konsultasi layanan digital.',
      '',
      `*Nama:* ${String(formData.get('name') || '').trim()}`,
      `*Layanan:* ${String(formData.get('serviceType') || '').trim()}`,
      `*Jenis bisnis:* ${String(formData.get('businessType') || '').trim()}`,
      `*Jenis website:* ${String(websiteType).trim()}`,
      `*Perkiraan anggaran jasa:* ${String(formData.get('budget') || '').trim()}`,
      '',
      'Mohon informasi langkah selanjutnya. Terima kasih.',
    ].join('\n');
    const nextWhatsappUrl = `https://wa.me/${recipientNumber}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(nextWhatsappUrl);
    setSubmitted(true);
    const whatsappWindow = window.open(nextWhatsappUrl, '_blank', 'noopener,noreferrer');
    if (!whatsappWindow) {
      window.location.assign(nextWhatsappUrl);
    }
  };

  return (
    <section id="faq-section" className="pt-12 pb-16 md:pt-16 md:pb-20 w-full relative bg-[#0A0A0A] text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute left-0 top-24 w-[420px] h-[420px] bg-cyan-300/[0.08] rounded-full blur-[110px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 relative z-10">
        <div className="flex items-center gap-3 mb-14 md:mb-16">
          <span className="w-[6px] h-[6px] rounded-full bg-cyan-500 shrink-0" />
          <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.24em] text-white/45">
            04 - FAQ & Konsultasi
          </span>
          <div className="flex-1 h-px bg-white/[0.12]" />
        </div>

        <div className="grid xl:grid-cols-[0.85fr_1.15fr] gap-10 xl:gap-16 items-start">
          <div>
            <Gsap.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[34px] sm:text-[46px] lg:text-[56px] font-black uppercase tracking-[-0.03em] leading-[0.95] text-white"
            >
              Pertanyaan
              <br />
              <span className="text-white/35">Sebelum Mulai.</span>
            </Gsap.h2>

            <div className="mt-8 border-t border-white/[0.12]">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question} className="border-b border-white/[0.12]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="w-full py-5 md:py-6 flex items-center justify-between gap-5 text-left"
                    >
                      <span className="font-bold text-[15px] md:text-[17px] text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-white/45 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-400' : ''}`}
                      />
                    </button>

                    <GsapPresence>
                      {isOpen && (
                        <Gsap.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm md:text-[15px] leading-7 text-white/65">
                            {index === 1 ? (
                              <>
                                Proses pengerjaan website membutuhkan waktu sekitar <strong className="font-semibold text-white">7–14 hari kerja</strong>, tergantung kompleksitas dan kelengkapan materi yang diberikan. Jadwal mulai iklan menyesuaikan kesiapan materi dan akun iklan.
                              </>
                            ) : faq.answer}
                          </p>
                        </Gsap.div>
                      )}
                    </GsapPresence>
                  </div>
                );
              })}
            </div>
          </div>

          <Gsap.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-white/[0.14] bg-[#0A0A0A] rounded-[6px] p-5 sm:p-7 md:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
          >
            <div className="mb-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-600 mb-3">
                05 - Konsultasi
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
                Rencanakan Kebutuhan Digital untuk bisnis Anda
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/60">
                Isi detail singkat agar saya dapat memahami kebutuhan bisnis Anda.
              </p>
            </div>

            <form id="consultation-form" onSubmit={handleSubmit} className="scroll-mt-24 space-y-7">
              <div>
                <label htmlFor="service-type" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-white/75 mb-2.5">
                  Layanan yang Dibutuhkan
                </label>
                <div className="relative">
                  <select
                    id="service-type"
                    name="serviceType"
                    required
                    value={serviceType}
                    onChange={(event) => setServiceType(event.target.value)}
                    className="w-full h-12 md:h-14 appearance-none border border-white/[0.16] bg-neutral-900 pl-4 pr-12 text-sm text-white outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  >
                    <option value="" disabled>Pilih layanan</option>
                    {SERVICE_TYPES.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                </div>
              </div>

              <div>
                <label htmlFor="consultation-name" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-white/75 mb-2.5">
                  Nama
                </label>
                <input
                  id="consultation-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Masukkan nama Anda"
                  className="w-full h-12 md:h-14 border border-white/[0.16] bg-neutral-900 px-4 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label htmlFor="business-type" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-white/75 mb-2.5">
                  Jenis Bisnis
                </label>
                <div className="relative">
                  <select
                    id="business-type"
                    name="businessType"
                    required
                    defaultValue=""
                    className="w-full h-12 md:h-14 appearance-none border border-white/[0.16] bg-neutral-900 pl-4 pr-12 text-sm text-white outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  >
                    <option value="" disabled>Pilih jenis bisnis</option>
                    {BUSINESS_TYPES.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                </div>
              </div>

              <fieldset>
                <legend className="text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-white/75 mb-3">
                  Jenis Website
                </legend>
                <p className="mb-3 text-xs leading-5 text-white/45">
                  Isi jika kebutuhan Anda mencakup pembuatan website.
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {WEBSITE_TYPES.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 min-h-12 border border-white/[0.12] bg-white/[0.04] px-3.5 py-3 text-sm text-white/75 cursor-pointer transition-colors hover:border-cyan-400 has-[:checked]:border-cyan-400 has-[:checked]:bg-cyan-400/10 has-[:checked]:text-white"
                    >
                      <input
                        type="radio"
                        name="websiteType"
                        value={item}
                        required={serviceType === 'Pembuatan Website' || serviceType === 'Website dan Meta Ads'}
                        className="accent-cyan-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="budget" className="block text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-white/75 mb-2.5">
                  Perkiraan Anggaran Jasa
                </label>
                <p className="mb-2.5 text-xs leading-5 text-white/45">
                  Anggaran belanja iklan dibicarakan terpisah.
                </p>
                <div className="relative">
                  <select
                    id="budget"
                    name="budget"
                    required
                    defaultValue=""
                    className="w-full h-12 md:h-14 appearance-none border border-white/[0.16] bg-neutral-900 pl-4 pr-12 text-sm text-white outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  >
                    <option value="" disabled>Pilih estimasi budget</option>
                    {BUDGETS.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                </div>
              </div>

              {submitted && (
                <p role="status" className="border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-sm leading-6 text-white/80">
                  Formulir siap. Jika belum berlanjut otomatis,{' '}
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="font-bold text-cyan-300 underline underline-offset-2">
                    lanjutkan konsultasi
                  </a>.
                </p>
              )}

              <button
                type="submit"
                className="group w-full sm:w-auto min-w-[210px] h-12 md:h-14 bg-cyan-400 text-black px-6 flex items-center justify-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-white transition-colors"
              >
                Kirim Formulir
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </Gsap.div>
        </div>
      </div>
    </section>
  );
});

export default FAQContactSection;
