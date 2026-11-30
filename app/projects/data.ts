import type { ProjectItem } from "./types";

export const projects: ProjectItem[] = [
  {
    slug: "personal-portfolio-blog",
    title: "Personal Portfolio & Blog",
    description:
      "Website portfolio pribadi dengan arsitektur hybrid Next.js App Router: halaman utama ringkas, arsip proyek dinamis, dan nested layout blog.",
    date: "2026-11-30",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/personal-portfolio-blog.png",
    content: [
      "Website portfolio pribadi yang dirancang untuk memperkenalkan profil, menampilkan proyek pilihan, serta menjadi wadah catatan teknis dan ulasan di masa depan.",
      "Arsitektur navigasinya difokuskan pada konsistensi UX: 4 menu utama (Home, About, Projects, Blog) masing-masing mewakili halaman nyata, sementara seluruh tautan kontak diletakkan di Footer global agar selalu mudah diakses dari halaman mana pun.",
      "Halaman utama hanya menampilkan 3 proyek terbaru agar tetap ringkas dan mudah dipindai, sedangkan arsip lengkap berada di /projects dan studi kasus detail di /projects/[slug]. Bagian Blog memanfaatkan nested layout dengan sub-navigasi (Tips, Places, Affiliate).",
      "Dibangun menggunakan Next.js 16 App Router, React 19, TypeScript strict, dan Tailwind CSS v4 dengan dukungan mode terang dan gelap otomatis.",
    ],
    demoUrl: "https://briyan.my.id",
    repoUrl: "https://github.com/BriyanNicho/briyan-app",
  },
  {
    slug: "vanlife-rental-app",
    title: "VanLife — Camper Van Rental",
    description:
      "Aplikasi penyewaan camper van lengkap dengan katalog van, halaman detail, serta Host Dashboard (income, reviews, dan manajemen van) berbasis Supabase.",
    date: "2026-11-09",
    stack: ["Next.js", "React", "Supabase", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/vanlife-rental-app.png",
    content: [
      "Berawal dari proyek VanLife pada jalur Frontend Career Path Scrimba, aplikasi ini saya kembangkan ulang dan migrasikan ke Next.js App Router dengan styling Tailwind CSS.",
      "Seluruh data katalog camper van dan daftar van milik host diambil secara dinamis dari database Supabase, menggantikan mock server statis.",
      "Dilengkapi autentikasi host menggunakan Supabase Auth (signInWithPassword) serta nested routing untuk area Host Dashboard yang mencakup ringkasan dashboard, laporan pendapatan (/host/income), ulasan penyewa (/host/reviews), dan detail pengelolaan tiap van (/host/vans/[id]).",
    ],
    demoUrl: "https://vanlife-scrimba-umber.vercel.app",
    repoUrl: "https://github.com/BriyanNicho/vanlife-scrimba",
  },
  {
    slug: "chef-gemini",
    title: "Chef Gemini — AI Recipe Generator",
    description:
      "Aplikasi pembuat resep masakan berbasis AI yang mengubah daftar bahan di dapur menjadi resep terstruktur menggunakan Google Gemini API.",
    date: "2026-10-30",
    stack: ["React", "Vite", "Gemini API", "Vercel Functions", "JavaScript"],
    content: [
      "Dikembangkan ulang dari proyek Chef Claude (Scrimba) menjadi identitas Chef Gemini dengan integrasi penuh ke Google Gemini API, tampilan gradient baru, validasi input bahan, animasi loading, dan auto-scroll otomatis ke hasil resep.",
      "Pengguna cukup memasukkan daftar bahan makanan yang tersedia, lalu aplikasi menghasilkan rekomendasi resep lengkap yang dirender rapi dalam format Markdown menggunakan react-markdown.",
      "Dari sisi keamanan, pemanggilan Gemini API tidak dilakukan langsung dari browser: saat pengembangan lokal permintaan diteruskan lewat Vite server proxy, sedangkan di produksi ditangani oleh Vercel Serverless Function (api/gemini.js) sehingga GEMINI_API_KEY tetap aman di sisi server.",
    ],
    repoUrl: "https://github.com/BriyanNicho/chef-gemini",
  },
  {
    slug: "personal-dashboard",
    title: "Personal Dashboard — New Tab Extension",
    description:
      "Dashboard personal bergaya halaman New Tab (Manifest V3) dengan latar acak Unsplash, harga kripto real-time, jam langsung, dan cuaca berbasis geolokasi.",
    date: "2026-10-06",
    stack: ["JavaScript", "HTML", "CSS", "Vite", "REST API"],
    content: [
      "Aplikasi dashboard personal ringan berbasis HTML, CSS, dan JavaScript native (async/await) yang juga dilengkapi konfigurasi Chrome Extension Manifest V3 (chrome_url_overrides.newtab).",
      "Mengintegrasikan beberapa REST API sekaligus secara asinkron: Unsplash API untuk gambar latar alam acak lengkap dengan kredit fotografer dan fallback otomatis, CoinGecko API untuk memantau harga serta rentang 24 jam Dogecoin, serta OpenWeatherMap API yang dipadukan dengan Browser Geolocation API untuk menampilkan suhu dan kota saat ini.",
      "Ditambah tampilan jam real-time yang diperbarui setiap detik, membangun fondasi kuat dalam penanganan asynchronous JavaScript, error handling, dan manipulasi DOM tanpa framework.",
    ],
    repoUrl: "https://github.com/BriyanNicho/personal-dashboard",
  },
];

export function getAllProjects(): ProjectItem[] {
  return [...projects].sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestProjects(limit = 3): ProjectItem[] {
  return getAllProjects().slice(0, limit);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
