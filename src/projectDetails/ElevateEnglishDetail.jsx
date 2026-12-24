import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Elevate English",
  category: "Situs Pendidikan",
  heroImg: "/projects/english.webp",
  needs: "Menjelaskan program kursus bahasa Inggris, metode belajar, pilihan kelas, serta jalur konsultasi bagi pelajar dan profesional.",
  solution: "Situs kursus yang menyajikan program, metode, pengajar, pilihan jadwal, dan konsultasi dalam satu alur yang mudah dipahami.",
  preview: "Halaman website menampilkan program General English, Conversation, Business English, IELTS/TOEFL, metode belajar, dan FAQ.",
  year: "2026",
  features: [
    "Program pembelajaran: menampilkan pilihan General English, Conversation, Business English, serta persiapan IELTS dan TOEFL.",
    "Metode belajar terstruktur: menjelaskan alur Kenali, Rancang, Pelajari, dan Kuasai untuk mendukung perkembangan siswa.",
    "Pilihan konsultasi: memberikan jalur bagi calon peserta untuk memulai pembelajaran melalui konsultasi gratis.",
    "Informasi akademi: menyajikan pengalaman pengajar, metode interaktif, kelas online maupun offline, dan FAQ.",
  ],
  links: {
    live: "https://elevateyourenglish.lovable.app/",
  },
};

export default function ElevateEnglishDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
