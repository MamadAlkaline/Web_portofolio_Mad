/**
 * ============================================================================
 * DATA KONTEN PORTOFOLIO MOCH SHOLEH & MAD STUDIO PRINT
 * ============================================================================
 * Anda cukup mengubah isi file ini untuk memperbarui teks, karya, akun brand,
 * pengalaman event, layanan toko, galeri, ulasan, dan tautan tanpa menyentuh HTML.
 *
 * Cari tanda "[ISI" untuk menemukan sisa bagian yang masih bisa Anda lengkapi.
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. IDENTITAS & PROFIL PRIBADI
  // --------------------------------------------------------------------------
  profile: {
    name: "Moch Sholeh",
    // Teks yang diketik bergantian di bagian Hero
    typingRoles: ["Video Editor", "Graphic Designer", "Content Creator"],
    // Kalimat singkat hero (bisa diubah sesuai gaya editing Anda)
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

    // Showreel Hero (langsung berputar otomatis muted loop + tombol Unmute)
    showreel: {
      // [UBAH] Bisa diganti kapan saja dengan file showreel kompilasi Anda di folder assets/
      videoSrc: "assets/video-asus-rog.mp4",
      poster: "assets/showreel-poster.webp",
      caption: "Showreel & Video Editing Highlight — Moch Sholeh"
    },

    // Dua paragraf pendek di bagian Tentang
    aboutParagraphs: [
      "Saya Moch Sholeh, lulusan S1 Teknologi Informasi (spesialisasi Visual Effects) dari Universitas AMIKOM Yogyakarta (2025) yang berbasis di Nganjuk, Jawa Timur. Saya berpengalaman mengelola konten media sosial multi-brand di PT. Kong Akademi—mulai dari riset tren, penulisan naskah Reels, storyboard, hingga produksi visual dan desain—serta menjalankan usaha studio foto dan percetakan MAD STUDIO PRINT.",
      "Saya sudah mengerjakan liputan dan dokumentasi event langsung di lapangan, dari peliputan sampai penyuntingan akhir. Terbiasa bekerja dengan tenggat waktu ketat, koordinasi lintas tim, dan menjaga konsistensi gaya visual di setiap platform."
    ],

    // Daftar tools (ditampilkan sebagai badge melayang tanpa persentase)
    tools: [
      "Adobe Premiere Pro",
      "After Effects",
      "CapCut",
      "Photoshop",
      "CorelDRAW"
    ],

    // Statistik angka count-up (berdasarkan data nyata di halaman ini)
    stats: [
      { value: 5, suffix: "", label: "Tools Kreatif Utama" },
      { value: 3, suffix: "", label: "Event Besar Diliput" },
      { value: 8, suffix: "", label: "Layanan MAD STUDIO PRINT" },
      { value: 2025, suffix: "", label: "Lulus S1 Visual Effects" }
    ],

    // Form kontak: isi endpoint Formspree Anda (misal "https://formspree.io/f/xxxxxxx").
    // Jika dikosongkan, form akan membuka aplikasi email (mailto:) secara otomatis.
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
  // 3. DAFTAR KARYA (Langsung diambil dari Google Drive Portofolio Moch Sholeh)
  // --------------------------------------------------------------------------
  // Catatan:
  // - Item video dengan `previewVideo` (.mp4 lokal) langsung menampilkan video bergerak di kartu!
  // - Item video Google Drive menampilkan thumbnail frame asli dari Drive + modal pemutar video.
  portfolio: [
    {
      id: "karya-1",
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
      id: "karya-2",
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
      id: "karya-3",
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
      id: "karya-4",
      title: "VIGILANTE — Video Edit",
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
      description: "Penyuntingan video sinematik VIGILANTE — klik untuk memutar langsung dari Google Drive."
    },
    {
      id: "karya-5",
      title: "Ucapan Hari Raya — Motion Graphics",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1cibrc_JOrWh7g_upeeBRVyrBx8OEA_9z&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Video motion graphics Ucapan Hari Raya oleh Moch Sholeh",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1cibrc_JOrWh7g_upeeBRVyrBx8OEA_9z/view",
      description: "Video animasi motion graphics ucapan Hari Raya untuk publikasi media sosial."
    },
    {
      id: "karya-6",
      title: "Bumper Mobile Legends & Bank BPD",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1L0HfpssUFe4XsOufN5HwYdG0kgQsq8r0&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Video bumper animasi oleh Moch Sholeh",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1L0HfpssUFe4XsOufN5HwYdG0kgQsq8r0/view",
      description: "Video bumper energik untuk opening acara dan konten gaming/event."
    },
    {
      id: "karya-7",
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
      id: "karya-8",
      title: "Desa Jaga Ruang — Video Dokumentasi",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=1ekof2S5XhuzwGXedsAS0rXjnbfNhhfnp&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Video dokumentasi Desa Jaga Ruang",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1ekof2S5XhuzwGXedsAS0rXjnbfNhhfnp/view",
      description: "Liputan dan penyuntingan dokumentasi lapangan Desa Jaga Ruang."
    },
    {
      id: "karya-9",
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
      id: "karya-10",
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
      id: "karya-11",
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
      id: "karya-12",
      title: "UI/UX Mobile Apps — Fotogenic Photobooth",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-4.jpg",
      fullImage: "assets/karya-desain-4.jpg",
      width: 960,
      height: 540,
      alt: "Desain landing page aplikasi mobile Fotogenic Photobooth",
      description: "Presentasi desain tampilan aplikasi mobile untuk layanan photobooth interaktif."
    },
    {
      id: "karya-13",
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
      id: "karya-14",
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
      id: "karya-15",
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
      id: "karya-16",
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
      id: "karya-17",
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
      id: "karya-18",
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
      id: "karya-19",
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
      id: "karya-20",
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
    }
  ],

  // --------------------------------------------------------------------------
  // 3A. SOROTAN REELS & POSTINGAN INSTAGRAM (Embed Resmi Langsung Tampil)
  // --------------------------------------------------------------------------
  instagramWorks: [
    {
      id: "ig-reel-1",
      label: "Instagram Reel #1",
      type: "Video Reel",
      url: "https://www.instagram.com/reel/DgbxqamxgvP/",
      embedUrl: "https://www.instagram.com/reel/DgbxqamxgvP/embed/"
    },
    {
      id: "ig-reel-2",
      label: "Instagram Reel #2",
      type: "Video Reel",
      url: "https://www.instagram.com/reel/DgSyCcoR9aG/",
      embedUrl: "https://www.instagram.com/reel/DgSyCcoR9aG/embed/"
    },
    {
      id: "ig-reel-3",
      label: "Instagram Reel #3",
      type: "Video Reel",
      url: "https://www.instagram.com/reel/DgIkwiDRqJn/",
      embedUrl: "https://www.instagram.com/reel/DgIkwiDRqJn/embed/"
    },
    {
      id: "ig-reel-4",
      label: "Instagram Reel #4",
      type: "Video Reel",
      url: "https://www.instagram.com/reel/De4cq35x1zO/",
      embedUrl: "https://www.instagram.com/reel/De4cq35x1zO/embed/"
    },
    {
      id: "ig-post-1",
      label: "Foto Editan Instagram",
      type: "Foto Editan",
      url: "https://www.instagram.com/p/Dg-GbeVIFlw/",
      embedUrl: "https://www.instagram.com/p/Dg-GbeVIFlw/embed/"
    }
  ],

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
      instagramHandle: "@sekolahdigital.drwahidin",
      instagramUrl: "https://www.instagram.com/sekolahdigital.drwahidin/",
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
  // 4. PENGALAMAN EVENT (Timeline Jalur Misi)
  // --------------------------------------------------------------------------
  events: [
    {
      id: "event-1",
      name: "Nganjuk Mantu 2026",
      role: "Video Editor",
      year: "2026",
      // [UBAH] Isi satu kalimat tugas Anda pada event ini
      task: "[ISI: satu kalimat tugas saya di Nganjuk Mantu 2026]",
      thumbnail: "assets/event-1.webp",
      width: 640,
      height: 360,
      alt: "Dokumentasi Nganjuk Mantu 2026",
      planetColor: "#22d3ee",
      videoType: "youtube",
      // [UBAH] Isi tautan hasil video event (YouTube / Google Drive / .mp4)
      videoSrc: ""
    },
    {
      id: "event-2",
      name: "Tago Festival",
      role: "Videografer dan Editor",
      // [UBAH] Isi tahun pelaksanaan
      year: "[ISI]",
      // [UBAH] Isi satu kalimat tugas Anda pada event ini
      task: "[ISI: satu kalimat tugas saya di Tago Festival]",
      thumbnail: "assets/event-2.webp",
      width: 640,
      height: 360,
      alt: "Dokumentasi Tago Festival",
      planetColor: "#a855f7",
      videoType: "youtube",
      // [UBAH] Isi tautan hasil video event
      videoSrc: ""
    },
    {
      id: "event-3",
      name: "Sparkling Nganjuk Carnival",
      role: "Relawan, Tim Media dan Video Editor",
      // [UBAH] Isi tahun pelaksanaan
      year: "[ISI]",
      // [UBAH] Isi satu kalimat tugas Anda pada event ini
      task: "[ISI: satu kalimat tugas saya di Sparkling Nganjuk Carnival]",
      thumbnail: "assets/event-3.webp",
      width: 640,
      height: 360,
      alt: "Dokumentasi Sparkling Nganjuk Carnival",
      planetColor: "#38bdf8",
      videoType: "youtube",
      // [UBAH] Isi tautan hasil video event
      videoSrc: ""
    }
  ],

  // --------------------------------------------------------------------------
  // 5. TOKO: MAD STUDIO PRINT
  // --------------------------------------------------------------------------
  shop: {
    name: "MAD STUDIO PRINT",
    tagline: "Studio foto, cetak foto, pas foto, dan percetakan di Nganjuk.",

    // [UBAH] Perbarui skor dan jumlah ulasan Google secara berkala di sini
    reviews: {
      score: 5.0,
      scoreDisplay: "5,0",
      count: 13,
      label: "ulasan Google"
    },

    address: "Jl. Bojonegoro, Talang, Kec. Rejoso, Kabupaten Nganjuk, Jawa Timur 64453",

    // [UBAH] Ganti openLabel (tampilan teks) dan openHour (angka 0-23 untuk status Buka/Tutup otomatis)
    hours: {
      openLabel: "[ISI]",
      closeLabel: "22.00",
      openHour: 8,
      closeHour: 22
    },

    // [UBAH] Ganti URL di bawah dengan nilai atribut src dari fitur "Sematkan peta" resmi Google Maps toko Anda
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Mad%20Studio%20Print%20Rejoso%20Nganjuk&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsRouteUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Mad+Studio+Print+Rejoso+Nganjuk",

    instagramHandle: "@madstudioprint",
    instagramUrl: "https://www.instagram.com/madstudioprint/",

    whatsappNumber: "6287862794753",
    whatsappMessage: "Halo MAD STUDIO PRINT, saya mau tanya layanan ...",

    // 8 layanan toko (flip card)
    services: [
      {
        title: "Print dan Fotocopy",
        icon: "printer",
        description: "[ISI: keterangan singkat layanan Print dan Fotocopy]"
      },
      {
        title: "Cetak Foto",
        icon: "photo",
        description: "[ISI: keterangan singkat layanan Cetak Foto]"
      },
      {
        title: "Pas Foto",
        icon: "id-card",
        description: "[ISI: keterangan singkat layanan Pas Foto]"
      },
      {
        title: "Laminating",
        icon: "layers",
        description: "[ISI: keterangan singkat layanan Laminating]"
      },
      {
        title: "Video dan Dokumentasi",
        icon: "video",
        description: "[ISI: keterangan singkat layanan Video dan Dokumentasi]"
      },
      {
        title: "Foto Produk",
        icon: "box",
        description: "[ISI: keterangan singkat layanan Foto Produk]"
      },
      {
        title: "Foto Wisuda dan Wedding",
        icon: "camera",
        description: "[ISI: keterangan singkat layanan Foto Wisuda dan Wedding]"
      },
      {
        title: "Cetak Undangan",
        icon: "mail",
        description: "[ISI: keterangan singkat layanan Cetak Undangan]"
      }
    ],

    // 6 galeri hasil toko (terhubung ke lightbox yang sama dengan bagian Karya)
    gallery: [
      {
        id: "toko-1",
        title: "Hasil Cetak Foto 1",
        category: "Cetak Foto",
        thumbnail: "assets/toko-1.webp",
        fullImage: "assets/toko-1.webp",
        width: 600,
        height: 450,
        alt: "Contoh hasil cetak foto MAD STUDIO PRINT 1",
        description: "[ISI: keterangan singkat hasil cetak foto]"
      },
      {
        id: "toko-2",
        title: "Hasil Pas Foto 2",
        category: "Pas Foto",
        thumbnail: "assets/toko-2.webp",
        fullImage: "assets/toko-2.webp",
        width: 600,
        height: 450,
        alt: "Contoh hasil pas foto MAD STUDIO PRINT 2",
        description: "[ISI: keterangan singkat hasil pas foto]"
      },
      {
        id: "toko-3",
        title: "Desain Banner 3",
        category: "Desain & Cetak",
        thumbnail: "assets/toko-3.webp",
        fullImage: "assets/toko-3.webp",
        width: 600,
        height: 450,
        alt: "Contoh desain banner MAD STUDIO PRINT 3",
        description: "[ISI: keterangan singkat desain banner]"
      },
      {
        id: "toko-4",
        title: "Foto Produk 4",
        category: "Foto Produk",
        thumbnail: "assets/toko-4.webp",
        fullImage: "assets/toko-4.webp",
        width: 600,
        height: 450,
        alt: "Contoh foto produk MAD STUDIO PRINT 4",
        description: "[ISI: keterangan singkat foto produk]"
      },
      {
        id: "toko-5",
        title: "Foto Wisuda & Wedding 5",
        category: "Wisuda & Wedding",
        thumbnail: "assets/toko-5.webp",
        fullImage: "assets/toko-5.webp",
        width: 600,
        height: 450,
        alt: "Contoh foto wisuda dan wedding MAD STUDIO PRINT 5",
        description: "[ISI: keterangan singkat foto wisuda dan wedding]"
      },
      {
        id: "toko-6",
        title: "Cetak Undangan 6",
        category: "Undangan",
        thumbnail: "assets/toko-6.webp",
        fullImage: "assets/toko-6.webp",
        width: 600,
        height: 450,
        alt: "Contoh cetak undangan MAD STUDIO PRINT 6",
        description: "[ISI: keterangan singkat cetak undangan]"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. TIMELINE PENGALAMAN (Terbaru ke Terlama — diperbarui sesuai CV)
  // --------------------------------------------------------------------------
  experience: [
    {
      title: "Nganjuk Mantu 2026",
      role: "Video Editor",
      year: "2026"
    },
    {
      title: "Tago Festival",
      role: "Videografer dan Editor",
      year: "[ISI]"
    },
    {
      title: "Sparkling Nganjuk Carnival",
      role: "Relawan, Tim Media dan Video Editor",
      year: "[ISI]"
    },
    {
      title: "PT. Kong Akademi",
      role: "Content Creator",
      year: "Sep 2025 – Jul 2026"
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
