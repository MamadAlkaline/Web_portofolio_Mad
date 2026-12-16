/**
 * ============================================================================
 * DATA KONTEN PORTOFOLIO MOCH SHOLEH & MAD STUDIO PRINT
 * ============================================================================
 * Anda cukup mengubah isi file ini untuk memperbarui teks, karya, pengalaman
 * event, layanan toko, galeri, ulasan, dan tautan tanpa menyentuh index.html.
 *
 * Cari tanda "[ISI" untuk menemukan bagian yang perlu Anda lengkapi sendiri.
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. IDENTITAS & PROFIL PRIBADI
  // --------------------------------------------------------------------------
  profile: {
    name: "Moch Sholeh",
    // Teks yang diketik bergantian di bagian Hero
    typingRoles: ["Video Editor", "Graphic Designer", "Content Creator"],
    // [UBAH] Ganti dengan satu kalimat singkat tentang gaya editing Anda
    heroTagline: "[ISI: kalimat tentang gaya editing saya]",
    location: "Nganjuk, Jawa Timur, Indonesia",
    education: "S1 Teknologi Informasi (Visual Effects), Universitas AMIKOM Yogyakarta, lulus 2025",
    email: "moch.sholeh2912@gmail.com",
    whatsappNumber: "6285336319490",
    whatsappDisplay: "085336319490",
    linkedinUrl: "https://www.linkedin.com/in/moch-sholeh-bb2095282/",
    // [UBAH] Ganti file assets/CV-Moch-Sholeh.pdf dengan CV asli Anda
    cvPath: "assets/CV-Moch-Sholeh.pdf",
    // [UBAH] Ganti file assets/profile.jpg dengan foto profil Anda (rasio 1:1)
    profileImage: "assets/profile.jpg",
    profileImageAlt: "Foto profil Moch Sholeh di dalam bingkai helm astronot",

    // Showreel Hero (30-60 detik, autoplay muted loop)
    showreel: {
      // [UBAH] Masukkan file showreel .mp4 ke folder assets/, lalu isi "assets/showreel.mp4"
      videoSrc: "",
      // [UBAH] Gambar sampul sebelum video berjalan
      poster: "assets/showreel-poster.webp",
      caption: "Showreel 30–60 detik — Moch Sholeh"
    },

    // Dua paragraf pendek di bagian Tentang
    // [UBAH] Lengkapi teks di dalam tanda [ISI: ...] sesuai pengalaman asli Anda
    aboutParagraphs: [
      "[ISI: pengalaman jujur, misalnya mengelola 5 akun brand di PT. Kong Akademi dan memproduksi 5 konten per hari]. Saya lulusan S1 Teknologi Informasi (spesialisasi Visual Effects) dari Universitas AMIKOM Yogyakarta (2025) yang berbasis di Nganjuk, Jawa Timur, dan juga mengelola studio foto serta percetakan MAD STUDIO PRINT.",
      "Saya sudah mengerjakan liputan dan dokumentasi event langsung di lapangan, dari peliputan sampai penyuntingan akhir. [ISI: jelaskan singkat cara Anda bekerja dari brief, proses editing, sampai hasil akhir]."
    ],

    // Daftar tools (ditampilkan sebagai badge melayang tanpa persentase)
    tools: [
      "Adobe Premiere Pro",
      "After Effects",
      "CapCut",
      "Photoshop",
      "CorelDRAW"
    ],

    // Statistik angka count-up (menggunakan data nyata dari profil & toko;
    // [UBAH] Anda bisa mengubah angka/label sesuai data asli Anda)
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
  // 3. DAFTAR KARYA (8 contoh: 4 video, 3 desain grafis, 1 before/after)
  // --------------------------------------------------------------------------
  // Petunjuk videoType:
  // - "youtube" : isi videoSrc dengan URL YouTube (watch?v=... / youtu.be/... / embed/...)
  // - "gdrive"  : isi videoSrc dengan URL Google Drive (file/d/ID/view atau /preview)
  // - "mp4"     : isi videoSrc dengan path lokal, misal "assets/video-1.mp4"
  portfolio: [
    {
      id: "karya-1",
      title: "Judul Proyek 1",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Thumbnail video Judul Proyek 1",
      videoType: "youtube",
      // [UBAH] Isi tautan YouTube / Google Drive / file .mp4 Anda
      videoSrc: "",
      description: "[ISI: deskripsi singkat Judul Proyek 1]"
    },
    {
      id: "karya-2",
      title: "Judul Proyek 2",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Thumbnail video Judul Proyek 2",
      videoType: "gdrive",
      // [UBAH] Isi tautan Google Drive / YouTube / file .mp4 Anda
      videoSrc: "",
      description: "[ISI: deskripsi singkat Judul Proyek 2]"
    },
    {
      id: "karya-3",
      title: "Judul Proyek 3",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Photoshop"],
      thumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Thumbnail motion graphics Judul Proyek 3",
      videoType: "youtube",
      // [UBAH] Isi tautan video Motion Graphics Anda
      videoSrc: "",
      description: "[ISI: deskripsi singkat Judul Proyek 3]"
    },
    {
      id: "karya-4",
      title: "Judul Proyek 4",
      category: "Event & Dokumentasi",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Thumbnail video dokumentasi Judul Proyek 4",
      videoType: "mp4",
      // [UBAH] Isi path file .mp4 atau ubah videoType ke "youtube"/"gdrive"
      videoSrc: "",
      description: "[ISI: deskripsi singkat Judul Proyek 4]"
    },
    {
      id: "karya-5",
      title: "Judul Proyek 5",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-5.webp",
      fullImage: "assets/karya-5.webp",
      width: 600,
      height: 450,
      alt: "Karya desain grafis Judul Proyek 5",
      description: "[ISI: deskripsi singkat Judul Proyek 5]"
    },
    {
      id: "karya-6",
      title: "Judul Proyek 6",
      category: "Desain Grafis",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "assets/karya-6.webp",
      fullImage: "assets/karya-6.webp",
      width: 600,
      height: 450,
      alt: "Karya desain grafis Judul Proyek 6",
      description: "[ISI: deskripsi singkat Judul Proyek 6]"
    },
    {
      id: "karya-7",
      title: "Judul Proyek 7",
      category: "Desain Grafis",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-7.webp",
      fullImage: "assets/karya-7.webp",
      width: 600,
      height: 450,
      alt: "Karya desain grafis Judul Proyek 7",
      description: "[ISI: deskripsi singkat Judul Proyek 7]"
    },
    {
      id: "karya-8",
      title: "Judul Proyek 8",
      category: "Foto Editing",
      type: "before-after",
      tools: ["Photoshop"],
      // [UBAH] Ganti gambar sebelum & sesudah editing di folder assets/
      beforeImage: "assets/karya-8-before.webp",
      afterImage: "assets/karya-8-after.webp",
      beforeLabel: "Before",
      afterLabel: "After",
      width: 640,
      height: 400,
      alt: "Perbandingan foto editing sebelum dan sesudah Judul Proyek 8",
      description: "[ISI: deskripsi singkat retouch dan color grading Judul Proyek 8]"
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
      // [UBAH] Isi tahun pelaksanaan
      year: "[ISI]",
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
        // [UBAH] Isi keterangan singkat layanan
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
  // 6. TIMELINE PENGALAMAN (Terbaru ke Terlama)
  // --------------------------------------------------------------------------
  // [UBAH] Lengkapi tahun pada setiap entri di bawah ini
  experience: [
    {
      title: "Nganjuk Mantu 2026",
      role: "Video Editor",
      year: "[ISI]"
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
      year: "[ISI]"
    },
    {
      title: "PT. Dipdop Universe",
      role: "Magang Desain Grafis",
      year: "[ISI]"
    },
    {
      title: "CV. Parama Creative",
      role: "Freelance",
      year: "[ISI]"
    },
    {
      title: "Universitas AMIKOM Yogyakarta",
      role: "S1 Teknologi Informasi (Visual Effects)",
      year: "[ISI] – 2025"
    }
  ]
};
