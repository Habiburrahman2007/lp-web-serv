import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Homestay in Jogja",
  category: "Situs Perhotelan",
  heroImg: "/projects/homestay_in_jogja.webp",
  needs: "Menampilkan homestay di Yogyakarta secara jelas dan membantu calon tamu memahami unit, fasilitas, lokasi, serta suasana akomodasi.",
  solution: "Satu situs informatif yang menonjolkan kenyamanan homestay, fasilitas modern, dan akses praktis ke destinasi populer Yogyakarta.",
  showSocialProof: true,
  socialProof: [
    {
      src: "/testimoni/homestay/proposal.webp",
      alt: "Percakapan klien mengenai proposal dan estimasi biaya website Homestay in Jogja",
    },
    {
      src: "/testimoni/homestay/bahan.webp",
      alt: "Percakapan klien mengenai kebutuhan bahan dan data untuk pengembangan website",
    },
    {
      src: "/testimoni/homestay/bukti-tf.webp",
      alt: "Bukti pembayaran klien untuk pengerjaan dan revisi website Homestay in Jogja",
    },
  ],
  year: "2025",
  features: [
    "Tampilan homestay: memperkenalkan unit akomodasi yang tersedia dan suasananya yang nyaman seperti di rumah.",
    "Informasi fasilitas: menampilkan fasilitas modern yang dapat digunakan tamu.",
    "Informasi lokasi: menonjolkan akses praktis ke destinasi Yogyakarta seperti Malioboro, Kraton, Alun-Alun, dan Stasiun Tugu.",
    "Informasi untuk tamu: memperkenalkan akomodasi sebagai pilihan liburan bagi keluarga.",
  ],
  links: {
    live: "https://homestayinjogja.com/",
  },
};

export default function HomestayInJogjaDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
