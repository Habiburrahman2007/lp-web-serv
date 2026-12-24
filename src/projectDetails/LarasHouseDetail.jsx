import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Laras House",
  category: "Situs Perhotelan",
  heroImg: "/projects/laras.webp",
  needs: "Menjelaskan pilihan penginapan, tipe kamar, fasilitas, lokasi, kuliner, dan pengalaman menginap Laras House kepada calon tamu.",
  solution: "Situs terstruktur yang menonjolkan identitas tradisional Jawa sekaligus mempermudah calon tamu membandingkan lima tipe kamar.",
  preview: "Halaman website menampilkan lima tipe kamar, fasilitas, lokasi, Dapur Laras, dan informasi perjalanan secara terorganisir.",
  year: "2026",
  features: [
    "Presentasi lima tipe kamar: menampilkan pilihan Standard, Superior, Deluxe, Family, dan President Suite beserta karakter serta tarifnya.",
    "Informasi penginapan lengkap: menyajikan lokasi, waktu perjalanan, fasilitas, suasana, dan pilihan kamar dalam satu pengalaman situs yang terstruktur.",
    "Sorotan kuliner Laras: memperkenalkan Dapur Laras dan pengalaman makan malam bertema Jawa yang hangat.",
    "Panduan perjalanan: menyediakan informasi jarak ke bandara, Tugu Yogyakarta, Stasiun Tugu, dan Malioboro.",
  ],
  links: {
    live: "https://habiburrahman2007.github.io/laras-house/",
  },
};

export default function LarasHouseDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
