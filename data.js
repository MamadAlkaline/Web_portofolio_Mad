/**
 * ============================================================================
 * DATA KONTEN PORTOFOLIO MOCH SHOLEH & MAD STUDIO PRINT
 * ============================================================================
 * Anda cukup mengubah isi file ini untuk memperbarui teks, karya, akun brand,
 * pengalaman event, layanan toko, galeri, ulasan, dan tautan tanpa menyentuh HTML.
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. IDENTITAS & PROFIL PRIBADI
  // --------------------------------------------------------------------------
  profile: {
    name: "Moch Sholeh",
    typingRoles: ["Video Editor", "Graphic Designer", "Content Creator"],
    heroTagline:
      "Mengubah ide dan rekaman mentah menjadi konten visual yang rapi, dinamis, dan siap tayang untuk brand, media sosial, maupun event.",
    location: "Nganjuk, Jawa Timur, Indonesia",
    education: "S1 Teknologi Informasi (Visual Effects), Universitas AMIKOM Yogyakarta, lulus 2025",
    email: "moch.sholeh2912@gmail.com",
    whatsappNumber: "6285336319490",
    whatsappDisplay: "085336319490",
    linkedinUrl: "https://www.linkedin.com/in/moch-sholeh-bb2095282/",
    cvPath: "assets/CV-Moch-Sholeh.pdf",
    profileImage: "assets/profile.jpg",
    profileImageAlt: "Foto profil Moch Sholeh di dalam bingkai helm astronot",

    // Showreel Hero: langsung berputar otomatis muted loop + tombol Unmute
    showreel: {
      videoType: "mp4",
      videoSrc: "assets/showreel-bpd.mp4",
      poster: "https://drive.google.com/thumbnail?id=1liJvjJvPtuqFq4H52Bmnd9Vs1vmJ1-9Y&sz=w1000",
      caption: "Bumper Bank BPD DIY (Jogja) — Showreel Moch Sholeh"
    },

    // Dua paragraf pendek di bagian Tentang
    aboutParagraphs: [
      "Saya Moch Sholeh, lulusan S1 Teknologi Informasi (spesialisasi Visual Effects) dari Universitas AMIKOM Yogyakarta (2025) yang berbasis di Nganjuk, Jawa Timur. Saya berpengalaman mengelola konten media sosial multi-brand di PT. Kong Akademi—mulai dari riset tren, penulisan naskah Reels, storyboard, hingga produksi visual dan desain—serta menjalankan usaha studio foto dan percetakan MAD STUDIO PRINT.",
      "Saya sudah mengerjakan liputan dan dokumentasi event langsung di lapangan, dari peliputan sampai penyuntingan akhir. Dalam bekerja, saya juga memanfaatkan alur kerja modern berbantuan AI (ChatGPT, Claude, dan Gemini) untuk mempercepat riset ide, naskah, dan efisiensi produksi."
    ],

    // Daftar tools & AI yang digunakan (melayang pelan tanpa persentase)
    tools: [
      "Adobe Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "CapCut",
      "Photoshop",
      "CorelDRAW",
      "Canva",
      "ChatGPT",
      "Claude",
      "Gemini"
    ],

    // Statistik angka count-up (berdasarkan data nyata di halaman ini)
    stats: [
      { value: 10, suffix: "", label: "Tools Kreatif & AI" },
      { value: 3, suffix: "", label: "Event Besar 2026" },
      { value: 9, suffix: "", label: "Layanan MAD STUDIO PRINT" },
      { value: 2025, suffix: "", label: "Lulus S1 Visual Effects" }
    ],

    // Form kontak: isi endpoint Formspree Anda (misal "https://formspree.io/f/xxxxxxx").
    // Jika dikosongkan, form otomatis menggunakan mailto:.
    contactForm: {
      formspreeEndpoint: ""
    }
  },

  // --------------------------------------------------------------------------
  // 2. KATEGORI FILTER KARYA
  // --------------------------------------------------------------------------
  portfolioCategories: [
    "Semua",
    "Video",
    "Desain Grafis",
    "Foto Editing",
    "Motion Graphics",
    "Event & Dokumentasi"
  ],

  // --------------------------------------------------------------------------
  // 3. DAFTAR KARYA LENGKAP (Seluruh karya utama dari folder Google Drive PORTOFOLIO)
  // --------------------------------------------------------------------------
  portfolio: [
    // --- EVENT & DOKUMENTASI + VIDEO + MOTION GRAPHICS (20 PURE VIDEO) ---
    {
      id: "karya-0",
      title: "Nganjuk Mantu 2026 — After Movie",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
      thumbnail: "https://drive.google.com/thumbnail?id=1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm&sz=w800",
      fallbackThumbnail: "assets/event-1.webp",
      width: 640,
      height: 360,
      alt: "After Movie Nganjuk Mantu 2026",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm/view",
      description: "Video after movie dokumentasi acara Nganjuk Mantu 2026 — diputar langsung di website."
    },
    {
      id: "karya-1",
      title: "Sparkling Nganjuk Carnival 2026 — After Movie",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
      thumbnail: "https://drive.google.com/thumbnail?id=1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn&sz=w800",
      fallbackThumbnail: "assets/event-3.webp",
      width: 640,
      height: 360,
      alt: "After Movie Sparkling Nganjuk Carnival 2026",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn/view",
      description: "Video after movie dokumentasi acara Sparkling Nganjuk Carnival 2026."
    },
    {
      id: "karya-2",
      title: "ASUS ROG — Commercial Edit",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      previewVideo: "assets/video-asus-rog.mp4",
      thumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Video editing komersial ASUS ROG oleh Moch Sholeh",
      videoType: "mp4",
      videoSrc: "assets/video-asus-rog.mp4",
      description: "Video editing bergaya komersial produk ASUS ROG dengan transisi dinamis dan pacing cepat."
    },
    {
      id: "karya-3",
      title: "VFX 3D Camera Tracking",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      previewVideo: "assets/video-vfx-tracking.mp4",
      thumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Demo VFX 3D Camera Tracking oleh Moch Sholeh",
      videoType: "mp4",
      videoSrc: "assets/video-vfx-tracking.mp4",
      description: "Eksplorasi visual effects dan 3D camera tracking menggunakan Adobe After Effects."
    },
    {
      id: "karya-4",
      title: "Logo Motion Animation",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "CorelDRAW"],
      previewVideo: "assets/video-logo-motion.mp4",
      thumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Animasi bumper logo motion graphics oleh Moch Sholeh",
      videoType: "mp4",
      videoSrc: "assets/video-logo-motion.mp4",
      description: "Animasi intro/bumper logo untuk kebutuhan branding dan pembuka video."
    },
    {
      id: "karya-5",
      title: "VIGILANTE — Cinematic Video Edit",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1Q7ejbGeaoZ24jK07q0r9JmOmYh5q9jju&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Video edit VIGILANTE oleh Moch Sholeh",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1Q7ejbGeaoZ24jK07q0r9JmOmYh5q9jju/view",
      description: "Penyuntingan video sinematik VIGILANTE langsung diputar dari Google Drive."
    },
    {
      id: "karya-6",
      title: "Ucapan Hari Raya — Motion Graphics",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1cibrc_JOrWh7g_upeeBRVyrBx8OEA_9z&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Video motion graphics Ucapan Hari Raya",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1cibrc_JOrWh7g_upeeBRVyrBx8OEA_9z/view",
      description: "Video animasi motion graphics ucapan Hari Raya untuk publikasi media sosial."
    },
    {
      id: "karya-7",
      title: "Bumper Mobile Legends",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      thumbnail: "https://drive.google.com/thumbnail?id=1L0HfpssUFe4XsOufN5HwYdG0kgQsq8r0&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Video bumper Mobile Legends",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1L0HfpssUFe4XsOufN5HwYdG0kgQsq8r0/view",
      description: "Bumper animasi energik bertema esports Mobile Legends."
    },
    {
      id: "karya-8",
      title: "Bumper Bank BPD DIY (Jogja)",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      previewVideo: "assets/showreel-bpd.mp4",
      thumbnail: "https://drive.google.com/thumbnail?id=1liJvjJvPtuqFq4H52Bmnd9Vs1vmJ1-9Y&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Video bumper korporat Bank BPD DIY Jogja",
      videoType: "mp4",
      videoSrc: "assets/showreel-bpd.mp4",
      description: "Video bumper pembuka korporat untuk kebutuhan acara Bank BPD DIY (Jogja)."
    },
    {
      id: "karya-9",
      title: "Bumper SD Al Azhar",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      thumbnail: "https://drive.google.com/thumbnail?id=1wXCgeDraj5Q9CqSyu2_o4D7S4hdaHk6m&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Video bumper animasi SD Al Azhar",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1wXCgeDraj5Q9CqSyu2_o4D7S4hdaHk6m/view",
      description: "Video bumper resmi untuk kegiatan dan profil SD Al Azhar."
    },
    {
      id: "karya-10",
      title: "Iklan Mobile Legends",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1bVi7AJVj3rrekKxXAlfQ57HTviqT1kxr&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Video iklan promosi Mobile Legends",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1bVi7AJVj3rrekKxXAlfQ57HTviqT1kxr/view",
      description: "Video promosi komersial Mobile Legends dengan motion graphic dan sound design."
    },
    {
      id: "karya-11",
      title: "YouTube Shorts — Mobile Legends",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=1NOL2n2gQREoPEc--F8b0ZsbUdyvbIWnh&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Video vertikal YouTube Shorts Mobile Legends",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1NOL2n2gQREoPEc--F8b0ZsbUdyvbIWnh/view",
      description: "Konten video vertikal berdurasi singkat untuk YouTube Shorts / Reels."
    },
    {
      id: "karya-12",
      title: "Konten Sosmed — Starinc",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=1hGldMdaxLnpcfM0WE5Rs9gR1luatjj8n&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Video konten media sosial Starinc",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1hGldMdaxLnpcfM0WE5Rs9gR1luatjj8n/view",
      description: "Produksi dan penyuntingan konten video media sosial untuk brand Starinc."
    },
    {
      id: "karya-13",
      title: "Agritim — Video Produk Bakara",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1l9Zyibs0IV9Gj742n49Ttdt4F7sSJGj8&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Video promosi produk pertanian Bakara Agritim",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1l9Zyibs0IV9Gj742n49Ttdt4F7sSJGj8/view",
      description: "Video promosi produk pertanian Bakara untuk klien Agritim."
    },
    {
      id: "karya-14",
      title: "Agritim — Video Produk Weiko",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1OVriKcNauUrpoRLMBExAjDyqI5FBW-8b&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Video promosi produk pertanian Weiko Agritim",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1OVriKcNauUrpoRLMBExAjDyqI5FBW-8b/view",
      description: "Video edukasi dan promosi produk Herbisida Weiko untuk klien Agritim."
    },
    {
      id: "karya-15",
      title: "eFootball — Gaming Edit",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1EACytjoymKlJ2qiWqi05neh15JZMJ5Ih&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Video montase gaming eFootball",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1EACytjoymKlJ2qiWqi05neh15JZMJ5Ih/view",
      description: "Penyuntingan montase video gaming eFootball dengan ritme musik dan efek transisi."
    },
    {
      id: "karya-16",
      title: "Roblox — Gaming Edit",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=14u3WaQOjsStTLKErZZACgQgowYvREIEa&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Video editing konten gaming Roblox",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/14u3WaQOjsStTLKErZZACgQgowYvREIEa/view",
      description: "Video editing konten hiburan Roblox dengan pacing cepat untuk media sosial."
    },
    {
      id: "karya-17",
      title: "Short Movie — The Enigmatic Chronicles (AMICTA)",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1Fk3aA-1p_a1HmpechyuQ0dydNIQzhfeJ&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Film pendek The Enigmatic Chronicles AMICTA",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1Fk3aA-1p_a1HmpechyuQ0dydNIQzhfeJ/view",
      description: "Proyek film pendek The Enigmatic Chronicles untuk kompetisi AMICTA."
    },
    {
      id: "karya-18",
      title: "Desa Jaga Ruang — Video Dokumentasi",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
      thumbnail: "https://drive.google.com/thumbnail?id=1ekof2S5XhuzwGXedsAS0rXjnbfNhhfnp&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Video dokumentasi Desa Jaga Ruang",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1ekof2S5XhuzwGXedsAS0rXjnbfNhhfnp/view",
      description: "Liputan dan penyuntingan video dokumentasi lapangan Desa Jaga Ruang."
    },
    {
      id: "karya-19",
      title: "Dokumentasi Kegiatan Desa",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=1W--CzPi2U5yppwxAdv2T5qgci2KiUOIn&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Video dokumentasi kegiatan desa",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1W--CzPi2U5yppwxAdv2T5qgci2KiUOIn/view",
      description: "Video liputan dan rangkuman dokumentasi lapangan kegiatan masyarakat desa."
    },

    // --- DESAIN GRAFIS (18 KARYA DARI FOLDER DESAIN DRIVE) ---
    {
      id: "karya-20",
      title: "Best Concept Art — Srikandhi The Exile",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-1.jpg",
      fullImage: "assets/karya-desain-1.jpg",
      width: 960,
      height: 960,
      alt: "Desain poster Best of the Best Concept Art Srikandhi The Exile",
      description: "Desain publikasi Best of the Best Concept Art — The Mini Art of the Srikandhi The Exile."
    },
    {
      id: "karya-21",
      title: "Poster Promo Burger — Origin Altaste",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-2.jpg",
      fullImage: "assets/karya-desain-2.jpg",
      width: 768,
      height: 960,
      alt: "Poster promosi kuliner Burger Origin Altaste",
      description: "Desain poster promosi kuliner F&B dengan komposisi warna hangat dan tipografi tegas."
    },
    {
      id: "karya-22",
      title: "Poster Film — AFRAID",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-desain-3.jpg",
      fullImage: "assets/karya-desain-3.jpg",
      width: 960,
      height: 960,
      alt: "Poster film pendek AFRAID oleh Moch Sholeh",
      description: "Desain poster resmi film pendek AFRAID (Moch Sholeh sebagai Editor)."
    },
    {
      id: "karya-23",
      title: "UI/UX Mobile Apps — Fotogenic Photobooth",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "Canva"],
      thumbnail: "assets/karya-desain-4.jpg",
      fullImage: "assets/karya-desain-4.jpg",
      width: 960,
      height: 540,
      alt: "Desain landing page aplikasi mobile Fotogenic Photobooth",
      description: "Presentasi desain tampilan aplikasi mobile untuk layanan photobooth interaktif."
    },
    {
      id: "karya-24",
      title: "Poster Produk — Herbisida Weiko (Agritim)",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-5.jpg",
      fullImage: "assets/karya-desain-5.jpg",
      width: 640,
      height: 960,
      alt: "Desain poster produk Herbisida Weiko Agritim",
      description: "Desain materi promosi produk pertanian Herbisida Weiko 330 EC untuk klien Agritim."
    },
    {
      id: "karya-25",
      title: "Poster Produk — Zhenshi (Agritim)",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-7.jpg",
      fullImage: "assets/karya-desain-7.jpg",
      width: 678,
      height: 960,
      alt: "Desain poster produk Zhenshi Agritim",
      description: "Desain poster promosi produk untuk brand Agritim."
    },
    {
      id: "karya-26",
      title: "Best Illustration Art",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=14-vjBLlHfVBI6apKh8jvIvGi3tEiGUbo&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=14-vjBLlHfVBI6apKh8jvIvGi3tEiGUbo&sz=w1400",
      width: 800,
      height: 800,
      alt: "Desain Best Illustration oleh Moch Sholeh",
      description: "Karya desain visual publikasi Best Illustration."
    },
    {
      id: "karya-27",
      title: "VR Museum Arkheofosil — Desain Visual",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1XWXtlYilm4jY_mCyvq97wsA5S8CtX7rz&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1XWXtlYilm4jY_mCyvq97wsA5S8CtX7rz&sz=w1400",
      width: 800,
      height: 600,
      alt: "Desain visual VR Museum Arkheofosil",
      description: "Materi desain visual untuk proyek pameran VR Museum Arkheofosil."
    },
    {
      id: "karya-28",
      title: "Desain Visual AR / VR",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1XjyncWEvbE6o54xHTvFPsqmBo1MoVrvB&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1XjyncWEvbE6o54xHTvFPsqmBo1MoVrvB&sz=w1400",
      width: 800,
      height: 600,
      alt: "Desain grafis bertema teknologi AR VR",
      description: "Desain grafis publikasi bertema teknologi Augmented & Virtual Reality."
    },
    {
      id: "karya-29",
      title: "Welcome Gate Utama — Desain Event",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1VDuPR2U70y9vqnbs0fmxfK6vZPohzwEN&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1VDuPR2U70y9vqnbs0fmxfK6vZPohzwEN&sz=w1400",
      width: 800,
      height: 600,
      alt: "Desain gerbang utama Welcome Gate acara",
      description: "Desain cetak skala besar Welcome Gate untuk gerbang utama acara."
    },
    {
      id: "karya-30",
      title: "Desain Poster Seminar",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1uvuah1dAmtqXJkc69JIocPl6TCd4xBwD&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1uvuah1dAmtqXJkc69JIocPl6TCd4xBwD&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Desain poster acara seminar",
      description: "Poster publikasi seminar dengan hierarki informasi yang bersih dan mudah dibaca."
    },
    {
      id: "karya-31",
      title: "Desain Umbul-Umbul Event",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1fCoyk91EYJJMAlcSmRcQa6Q3yA70YINu&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1fCoyk91EYJJMAlcSmRcQa6Q3yA70YINu&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Desain cetak umbul-umbul acara",
      description: "Desain media promosi luar ruang (umbul-umbul) siap cetak."
    },
    {
      id: "karya-32",
      title: "Desain ID Card AMICTA",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1DNF1YZ_VR2a_yQwz7E3CaxevahnuiWls&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1DNF1YZ_VR2a_yQwz7E3CaxevahnuiWls&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Desain ID Card panitia dan peserta AMICTA",
      description: "Desain identitas cetak ID Card untuk kebutuhan acara kampus AMICTA."
    },
    {
      id: "karya-33",
      title: "Desain Overlay Live Stream",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1nblEBgtmSZo9NJfkuwu65OULqJDTnnGP&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1nblEBgtmSZo9NJfkuwu65OULqJDTnnGP&sz=w1400",
      width: 800,
      height: 450,
      alt: "Desain grafis overlay siaran langsung",
      description: "Desain bingkai visual dan overlay grafis untuk kebutuhan siaran langsung (live streaming)."
    },
    {
      id: "karya-34",
      title: "Poster Acara Ndlogok",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1Wqp1bWvLY0h5m_0W1uZk08EtYz42_h55&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1Wqp1bWvLY0h5m_0W1uZk08EtYz42_h55&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Desain poster acara Ndlogok",
      description: "Desain poster publikasi acara dengan gaya tipografi ekspresif."
    },
    {
      id: "karya-35",
      title: "Logo Semnas KOMA",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1KkhwMaNtcG7KXrfSsK353dwA19QIWXp0&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1KkhwMaNtcG7KXrfSsK353dwA19QIWXp0&sz=w1200",
      width: 800,
      height: 800,
      alt: "Desain logo Seminar Nasional KOMA",
      description: "Perancangan logo identitas acara Seminar Nasional KOMA."
    },
    {
      id: "karya-36",
      title: "Desain Kaos & Merchandise",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1yUUywNL-oxDk3fcD07IYNy1qFHP4QaeP&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1yUUywNL-oxDk3fcD07IYNy1qFHP4QaeP&sz=w1400",
      width: 800,
      height: 800,
      alt: "Desain apparel baju dan merchandise",
      description: "Desain grafis apparel dan mockup kaos siap produksi."
    },
    {
      id: "karya-37",
      title: "Desain Sertifikat Acara",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW", "Canva"],
      thumbnail: "https://drive.google.com/thumbnail?id=1btjoJ3620B8WFBWfK8YRnR-4KbRmHscR&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1btjoJ3620B8WFBWfK8YRnR-4KbRmHscR&sz=w1400",
      width: 800,
      height: 560,
      alt: "Desain sertifikat resmi acara",
      description: "Tata letak desain sertifikat penghargaan formal dan siap cetak."
    },

    // --- FOTO EDITING & MANIPULASI (9 KARYA + SLIDER BEFORE/AFTER) ---
    {
      id: "karya-38",
      title: "Retouching Wajah — Before / After",
      category: "Foto Editing",
      type: "before-after",
      tools: ["Photoshop"],
      beforeImage: "assets/karya-8-before.jpg",
      afterImage: "assets/karya-8-after.jpg",
      beforeLabel: "Before",
      afterLabel: "After",
      width: 600,
      height: 600,
      alt: "Perbandingan foto retouching wajah sebelum dan sesudah oleh Moch Sholeh",
      description: "Geser garis pembanding untuk melihat hasil skin retouching dan perapihan warna di Adobe Photoshop."
    },
    {
      id: "karya-39",
      title: "Photo Manipulation — ONIC Champion MPL ID S15",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-2.jpg",
      fullImage: "assets/karya-foto-2.jpg",
      width: 768,
      height: 960,
      alt: "Poster manipulasi foto ONIC Champion MPL ID Season 15",
      description: "Komposit foto, pencahayaan emas, dan tipografi 3D untuk poster esports ONIC Champion MPL ID Season 15."
    },
    {
      id: "karya-40",
      title: "Matchday Edit — Indonesia vs China",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-4.jpg",
      fullImage: "assets/karya-foto-4.jpg",
      width: 768,
      height: 960,
      alt: "Poster matchday foto editing Timnas Indonesia vs China",
      description: "Foto editing dan color grading poster pertandingan sepak bola Indonesia vs China."
    },
    {
      id: "karya-41",
      title: "Matchday Edit — Real Madrid vs Juventus",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-desain-6.jpg",
      fullImage: "assets/karya-desain-6.jpg",
      width: 768,
      height: 960,
      alt: "Poster manipulasi foto Real Madrid vs Juventus Club World Cup",
      description: "Manipulasi foto, blending stadion, dan atmosfer sinematik untuk poster laga Real Madrid vs Juventus."
    },
    {
      id: "karya-42",
      title: "Photo Manipulation — Final UCL Inter vs PSG",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-1.jpg",
      fullImage: "assets/karya-foto-1.jpg",
      width: 768,
      height: 960,
      alt: "Poster manipulasi foto Final Liga Champions Inter Milan vs PSG",
      description: "Komposit multi-pemain dan pewarnaan kontras biru untuk poster Final UEFA Champions League."
    },
    {
      id: "karya-43",
      title: "Photo Collage — PSG Champions of Europe",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-3.jpg",
      fullImage: "assets/karya-foto-3.jpg",
      width: 768,
      height: 960,
      alt: "Poster kolase foto PSG Champions of Europe",
      description: "Pengolahan kolase foto tim, pencahayaan rim-light, dan efek konfeti menggunakan Adobe Photoshop."
    },
    {
      id: "karya-44",
      title: "Photo Manipulation — Hari Lahir Pancasila",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-5.jpg",
      fullImage: "assets/karya-foto-5.jpg",
      width: 768,
      height: 960,
      alt: "Poster manipulasi foto peringatan Hari Lahir Pancasila",
      description: "Manipulasi foto bertema nasionalisme untuk peringatan Hari Lahir Pancasila dengan teknik compositing dan pencahayaan atmosfer."
    },
    {
      id: "karya-45",
      title: "Matchday Edit — MU vs Tottenham",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1m5Hse7upfarAVOoPvV-96DECn3cf8E6t&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1m5Hse7upfarAVOoPvV-96DECn3cf8E6t&sz=w1400",
      width: 768,
      height: 960,
      alt: "Poster foto editing pertandingan MU vs Tottenham",
      description: "Komposit foto dan color grading poster pertandingan sepak bola."
    },
    {
      id: "karya-46",
      title: "Matchday Edit — Germany vs Portugal",
      category: "Foto Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1sqvXAXAgE6t8LtFkU9nzOmWHtvXlzIp3&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1sqvXAXAgE6t8LtFkU9nzOmWHtvXlzIp3&sz=w1400",
      width: 768,
      height: 960,
      alt: "Poster foto editing pertandingan Germany vs Portugal",
      description: "Pengolahan foto pemain, tekstur latar, dan tipografi matchday."
    }
  ],

  // --------------------------------------------------------------------------
  // 3A. SOROTAN REELS INSTAGRAM (Dinonaktifkan agar semua pemutaran pure video)
  // --------------------------------------------------------------------------
  instagramWorks: [],

  // --------------------------------------------------------------------------
  // 3B. AKUN BRAND MEDIA SOSIAL YANG PERNAH DIKELOLA (IG & TIKTOK)
  // --------------------------------------------------------------------------
  managedAccounts: [
    {
      name: "Sekolah Freelancer",
      role: "Content Creator & Video Editor",
      instagramHandle: "@sekolah_freelancer",
      instagramUrl: "https://www.instagram.com/sekolah_freelancer/",
      tiktokHandle: "@sekolah_freelancer",
      tiktokUrl: "https://www.tiktok.com/@sekolah_freelancer"
    },
    {
      name: "Sekolah Digital dr. Wahidin",
      role: "Content Creator & Social Media",
      instagramHandle: "@smkdigital.drwahidin",
      instagramUrl: "https://www.instagram.com/smkdigital.drwahidin/",
      tiktokHandle: "@smkdigital.drwahidin",
      tiktokUrl: "https://www.tiktok.com/@smkdigital.drwahidin"
    },
    {
      name: "Lembar Pintar",
      role: "Reels, Storyboard & Carousel Content",
      instagramHandle: "@lembarpintarcanva",
      instagramUrl: "https://www.instagram.com/lembarpintarcanva/",
      tiktokHandle: "@lembarpintar",
      tiktokUrl: "https://www.tiktok.com/@lembarpintar"
    }
  ],

  // --------------------------------------------------------------------------
  // 4. PENGALAMAN EVENT 2026 (Timeline Jalur Misi)
  // --------------------------------------------------------------------------
  events: [
    {
      id: "event-1",
      name: "Nganjuk Mantu 2026",
      role: "DIT (Data Wrangler / Backup Media) & Video Editor After Movie",
      year: "2026",
      task: "Bertanggung jawab sebagai Data Wrangler (DIT) yang mengelola dan mencadangkan seluruh file rekaman dari kamera serta drone di lapangan, sekaligus menyunting video after movie acara.",
      thumbnail: "https://drive.google.com/thumbnail?id=1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm&sz=w800",
      fallbackThumbnail: "assets/event-1.webp",
      width: 640,
      height: 360,
      alt: "Dokumentasi Nganjuk Mantu 2026",
      planetColor: "#22d3ee",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm/view"
    },
    {
      id: "event-2",
      name: "Tago Festival",
      role: "Volunteer — Videografer Utama & Video Editor After Movie",
      year: "2026",
      task: "Berperan sebagai relawan sekaligus satu-satunya videografer yang meliput jalannya acara Tago Festival dari awal hingga akhir, lalu menyunting video after movie resminya.",
      thumbnail: "assets/event-tago.jpg",
      width: 750,
      height: 750,
      alt: "Poster Tago Festival 2026",
      planetColor: "#a855f7",
      externalUrl: "https://www.instagram.com/reel/DgbxqamxgvP/"
    },
    {
      id: "event-3",
      name: "Sparkling Nganjuk Carnival",
      role: "Volunteer — Tim Media, Dokumentasi & Video Editor",
      year: "2026",
      task: "Bergabung sebagai relawan Tim Media dan Dokumentasi untuk meliput kemeriahan karnaval langsung di lapangan serta menyunting konten video dan after movie publikasi acara.",
      thumbnail: "https://drive.google.com/thumbnail?id=1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn&sz=w800",
      fallbackThumbnail: "assets/event-3.webp",
      width: 640,
      height: 360,
      alt: "Dokumentasi Sparkling Nganjuk Carnival 2026",
      planetColor: "#38bdf8",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn/view"
    }
  ],

  // --------------------------------------------------------------------------
  // 5. TOKO: MAD STUDIO PRINT
  // --------------------------------------------------------------------------
  shop: {
    name: "MAD STUDIO PRINT",
    tagline: "Studio foto, cetak foto, pas foto, dan percetakan di Nganjuk.",

    reviews: {
      score: 5.0,
      scoreDisplay: "5,0",
      count: 13,
      label: "ulasan Google"
    },

    address: "Jl. Bojonegoro, Talang, Kec. Rejoso, Kabupaten Nganjuk, Jawa Timur 64453",

    hours: {
      openLabel: "06.30",
      closeLabel: "22.00",
      openHour: 6.5,
      closeHour: 22
    },

    // [UBAH] Ganti dengan URL src dari fitur "Sematkan peta" resmi Google Maps toko Anda
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Mad%20Studio%20Print%20Rejoso%20Nganjuk&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsRouteUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Mad+Studio+Print+Rejoso+Nganjuk",

    instagramHandle: "@madstudioprint",
    instagramUrl: "https://www.instagram.com/madstudioprint/",

    whatsappNumber: "6287862794753",
    whatsappMessage: "Halo MAD STUDIO PRINT, saya mau tanya layanan ...",

    // 9 layanan toko (flip card dengan keterangan jujur & informatif)
    services: [
      {
        title: "Print dan Fotocopy",
        icon: "printer",
        description:
          "Cetak dokumen tugas, laporan, dan berkas harian hitam-putih maupun warna, serta layanan fotocopy cepat dan rapi."
      },
      {
        title: "Cetak Foto",
        icon: "photo",
        description:
          "Cetak foto berbagai ukuran dengan warna tajam dan rapi untuk dokumentasi pribadi, keluarga, maupun kenang-kenangan."
      },
      {
        title: "Pas Foto",
        icon: "id-card",
        description:
          "Pas foto untuk keperluan ijazah, melamar kerja, KTP, dan berkas resmi lainnya. Bisa juga dipanggil langsung ke sekolah atau lokasi Anda."
      },
      {
        title: "Laminating",
        icon: "layers",
        description:
          "Laminating rapi dan awet untuk berbagai ukuran, mulai dari KTP dan kartu hingga ukuran F4 seperti akta kelahiran, ijazah, dan transkrip nilai."
      },
      {
        title: "Video dan Dokumentasi",
        icon: "video",
        description:
          "Layanan videografi sekaligus editing untuk berbagai acara menggunakan kamera mirrorless Sony a6400 dan iPhone 12."
      },
      {
        title: "Take Video UKIN PPG Guru",
        icon: "video",
        description:
          "Pengambilan video praktik pembelajaran UKIN PPG guru langsung ke kelas dengan Sony a6400 + editing rapi siap unggah.",
        linkUrl: "https://www.instagram.com/reel/DgIkwiDRqJn/",
        linkLabel: "Lihat Contoh di IG ↗"
      },
      {
        title: "Foto Produk",
        icon: "box",
        description:
          "Foto produk bersih dan menarik untuk kebutuhan katalog UMKM maupun jualan online—bisa di studio atau dipanggil langsung ke tempat usaha Anda."
      },
      {
        title: "Foto Wisuda dan Wedding",
        icon: "camera",
        description:
          "Dokumentasi foto wisuda dan pernikahan yang hangat dengan gaya natural dan harga bersahabat, dikerjakan sepenuh hati untuk mengabadikan momen penting Anda."
      },
      {
        title: "Cetak Undangan",
        icon: "mail",
        description:
          "Cetak undangan pernikahan, khitanan, maupun syukuran. Ukuran dan desain bebas request sesuai selera dan anggaran Anda."
      }
    ],

    // Bukti layanan Take Video UKIN PPG Guru (foto lapangan + contoh hasil Reel IG)
    ukinProof: {
      title: "Dokumentasi Take Video UKIN PPG Guru",
      subtitle:
        "Bukti pengerjaan langsung di ruang kelas menggunakan kamera mirrorless Sony a6400 + tripod, lengkap dengan proses editing rapi siap unggah.",
      reelUrl: "https://www.instagram.com/reel/DgIkwiDRqJn/",
      reelLabel: "Tonton Contoh Hasil UKIN di Instagram ↗",
      photos: [
        {
          id: "ukin-1",
          title: "Take Video UKIN PPG — Sesi Kelas 1",
          thumbnail: "assets/ukin-1.jpg",
          fullImage: "assets/ukin-1.jpg",
          width: 421,
          height: 960,
          alt: "Pengambilan video UKIN PPG guru di kelas menggunakan kamera mirrorless Sony a6400",
          description: "Pengambilan video praktik pembelajaran UKIN PPG langsung di ruang kelas dengan kamera mirrorless Sony a6400."
        },
        {
          id: "ukin-2",
          title: "Take Video UKIN PPG — Sesi Kelas 2",
          thumbnail: "assets/ukin-2.jpg",
          fullImage: "assets/ukin-2.jpg",
          width: 540,
          height: 960,
          alt: "Monitoring rekaman video UKIN PPG guru di layar Sony a6400",
          description: "Framing stabil di atas tripod dan pemantauan layar untuk memastikan seluruh aktivitas mengajar terekam jelas."
        },
        {
          id: "ukin-3",
          title: "Take Video UKIN PPG — Sesi Kelas 3",
          thumbnail: "assets/ukin-3.jpg",
          fullImage: "assets/ukin-3.jpg",
          width: 540,
          height: 960,
          alt: "Dokumentasi kelas UKIN PPG guru bersama siswa dengan Sony a6400",
          description: "Liputan penuh sesi praktik mengajar guru dari pembukaan hingga penutup, siap masuk tahap editing."
        }
      ]
    },

    // Galeri hasil toko dikosongkan sementara; otomatis muncul begitu Anda menambahkan foto di sini
    gallery: []
  },

  // --------------------------------------------------------------------------
  // 6. TIMELINE PENGALAMAN (Terbaru ke Terlama)
  // --------------------------------------------------------------------------
  experience: [
    {
      title: "Nganjuk Mantu 2026",
      role: "DIT (Data Wrangler) & Video Editor After Movie",
      year: "2026"
    },
    {
      title: "Tago Festival",
      role: "Volunteer — Videografer Utama & Video Editor After Movie",
      year: "2026"
    },
    {
      title: "Sparkling Nganjuk Carnival",
      role: "Volunteer — Tim Media, Dokumentasi & Video Editor",
      year: "2026"
    },
    {
      title: "PT. Kong Akademi",
      role: "Content Creator",
      year: "Sep 2025 – Jul 2026"
    },
    {
      title: "Shopee Indonesia",
      role: "Customer Service Inbound Call (3 Bulan)",
      year: "Jul – Sep 2025"
    },
    {
      title: "PT. Dipdop Universe",
      role: "Magang Desain Grafis",
      year: "Jun 2025 – Jul 2025"
    },
    {
      title: "CV. Parama Creative",
      role: "Freelance Creative",
      year: "2024 – 2025"
    },
    {
      title: "Universitas AMIKOM Yogyakarta",
      role: "S1 Teknologi Informasi (Visual Effects)",
      year: "Lulus 2025"
    }
  ]
};
