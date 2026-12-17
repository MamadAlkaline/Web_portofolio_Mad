/**
 * ============================================================================
 * PORTFOLIO DATA — MOCH SHOLEH & MAD STUDIO PRINT
 * ============================================================================
 * Edit this file to update profile copy, portfolio items, brand accounts,
 * events, studio services, reviews, and links without touching HTML.
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. IDENTITY & PERSONAL PROFILE
  // --------------------------------------------------------------------------
  profile: {
    name: "Moch Sholeh",
    typingRoles: ["Video Editor", "Graphic Designer", "Content Creator"],
    heroTagline:
      "Turning raw footage and creative concepts into sharp, dynamic, broadcast-ready visuals for brands, social media, and live events.",
    location: "Nganjuk, East Java, Indonesia",
    education: "B.Sc. in Information Technology (Visual Effects), Universitas AMIKOM Yogyakarta, Class of 2025",
    email: "moch.sholeh2912@gmail.com",
    whatsappNumber: "6285336319490",
    whatsappDisplay: "+62 853-3631-9490",
    linkedinUrl: "https://www.linkedin.com/in/moch-sholeh-bb2095282/",
    cvPath: "assets/CV-Moch-Sholeh.pdf",
    profileImage: "assets/profile.jpg",
    profileImageAlt: "Portrait of Moch Sholeh inside an astronaut helmet frame",

    // Hero Showreel (autoplay muted loop + Unmute button)
    showreel: {
      videoType: "mp4",
      videoSrc: "assets/showreel-bpd.mp4",
      poster: "https://drive.google.com/thumbnail?id=1liJvjJvPtuqFq4H52Bmnd9Vs1vmJ1-9Y&sz=w1000",
      caption: "Bank BPD DIY (Yogyakarta) Corporate Bumper — Moch Sholeh Showreel"
    },

    // Two concise About paragraphs
    aboutParagraphs: [
      "I am Moch Sholeh, a B.Sc. graduate in Information Technology (Visual Effects concentration) from Universitas AMIKOM Yogyakarta (2025), based in East Java, Indonesia. I have hands-on experience managing multi-brand social media channels at PT. Kong Akademi—handling trend research, Reels scripts, storyboards, video editing, and visual design—while also running my own photo studio and print shop, MAD STUDIO PRINT.",
      "I have covered live events directly on the ground, handling everything from on-site filming and media backup to final post-production editing. I also integrate modern AI workflows (ChatGPT, Claude, and Gemini) to accelerate ideation, scripting, and production turnaround without compromising visual quality."
    ],

    // Tools & AI badges (floating gently without skill percentages)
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

    // Count-up statistics (grounded strictly in real data on this page)
    stats: [
      { value: 10, suffix: "", label: "Creative & AI Tools" },
      { value: 3, suffix: "", label: "Major 2026 Events" },
      { value: 9, suffix: "", label: "MAD STUDIO PRINT Services" },
      { value: 2025, suffix: "", label: "B.Sc. Visual Effects Grad" }
    ],

    // Contact form: add your Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx").
    // If left blank, submissions automatically fall back to mailto:.
    contactForm: {
      formspreeEndpoint: ""
    }
  },

  // --------------------------------------------------------------------------
  // 2. PORTFOLIO FILTER CATEGORIES
  // --------------------------------------------------------------------------
  portfolioCategories: [
    "All",
    "Video",
    "Graphic Design",
    "Photo Editing",
    "Motion Graphics",
    "Events & Docs"
  ],

  // --------------------------------------------------------------------------
  // 3. COMPLETE PORTFOLIO (47 real works from Moch Sholeh's Google Drive)
  // --------------------------------------------------------------------------
  portfolio: [
    // --- EVENTS & DOCS + VIDEO + MOTION GRAPHICS (20 VIDEOS) ---
    {
      id: "karya-0",
      title: "Nganjuk Mantu 2026 — After Movie",
      category: "Events & Docs",
      type: "video",
      tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
      thumbnail: "https://drive.google.com/thumbnail?id=1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm&sz=w800",
      fallbackThumbnail: "assets/event-1.webp",
      width: 640,
      height: 360,
      alt: "Nganjuk Mantu 2026 After Movie by Moch Sholeh",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm/view",
      description: "Official after movie edit for Nganjuk Mantu 2026 — playable directly in browser."
    },
    {
      id: "karya-1",
      title: "Sparkling Nganjuk Carnival 2026 — After Movie",
      category: "Events & Docs",
      type: "video",
      tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
      thumbnail: "https://drive.google.com/thumbnail?id=1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn&sz=w800",
      fallbackThumbnail: "assets/event-3.webp",
      width: 640,
      height: 360,
      alt: "Sparkling Nganjuk Carnival 2026 After Movie",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn/view",
      description: "Official event documentation and after-movie cut for Sparkling Nganjuk Carnival 2026."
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
      alt: "ASUS ROG commercial video edit by Moch Sholeh",
      videoType: "mp4",
      videoSrc: "assets/video-asus-rog.mp4",
      description: "Fast-paced commercial-style edit for ASUS ROG featuring crisp transitions and kinetic pacing."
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
      alt: "VFX 3D Camera Tracking reel by Moch Sholeh",
      videoType: "mp4",
      videoSrc: "assets/video-vfx-tracking.mp4",
      description: "Visual effects and 3D camera tracking compositing showcase built in Adobe After Effects."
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
      alt: "Logo motion animation bumper by Moch Sholeh",
      videoType: "mp4",
      videoSrc: "assets/video-logo-motion.mp4",
      description: "Animated logo reveal and intro bumper designed for brand identity and video openers."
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
      alt: "VIGILANTE cinematic edit by Moch Sholeh",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1Q7ejbGeaoZ24jK07q0r9JmOmYh5q9jju/view",
      description: "Cinematic video montage edit for VIGILANTE with dramatic pacing and mood grading."
    },
    {
      id: "karya-6",
      title: "Eid Greeting — Motion Graphics",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1cibrc_JOrWh7g_upeeBRVyrBx8OEA_9z&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Eid festive greeting motion graphics animation",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1cibrc_JOrWh7g_upeeBRVyrBx8OEA_9z/view",
      description: "Animated Eid greeting motion graphic created for social media campaigns."
    },
    {
      id: "karya-7",
      title: "Mobile Legends — Event Bumper",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      thumbnail: "https://drive.google.com/thumbnail?id=1L0HfpssUFe4XsOufN5HwYdG0kgQsq8r0&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Mobile Legends esports animated bumper",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1L0HfpssUFe4XsOufN5HwYdG0kgQsq8r0/view",
      description: "High-energy animated broadcast bumper created for Mobile Legends esports tournaments."
    },
    {
      id: "karya-8",
      title: "Bank BPD DIY (Yogyakarta) — Corporate Bumper",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      previewVideo: "assets/showreel-bpd.mp4",
      thumbnail: "https://drive.google.com/thumbnail?id=1liJvjJvPtuqFq4H52Bmnd9Vs1vmJ1-9Y&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "Bank BPD DIY Yogyakarta corporate opening bumper",
      videoType: "mp4",
      videoSrc: "assets/showreel-bpd.mp4",
      description: "Corporate opening bumper animation produced for Bank BPD DIY (Yogyakarta)."
    },
    {
      id: "karya-9",
      title: "SD Al Azhar — School Bumper",
      category: "Motion Graphics",
      type: "video",
      tools: ["After Effects", "Adobe Premiere Pro"],
      thumbnail: "https://drive.google.com/thumbnail?id=1wXCgeDraj5Q9CqSyu2_o4D7S4hdaHk6m&sz=w800",
      fallbackThumbnail: "assets/karya-3.webp",
      width: 640,
      height: 360,
      alt: "SD Al Azhar animated intro bumper",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1wXCgeDraj5Q9CqSyu2_o4D7S4hdaHk6m/view",
      description: "Official motion bumper produced for SD Al Azhar school events and profile videos."
    },
    {
      id: "karya-10",
      title: "Mobile Legends — Promotional Ad",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1bVi7AJVj3rrekKxXAlfQ57HTviqT1kxr&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Mobile Legends commercial ad edit",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1bVi7AJVj3rrekKxXAlfQ57HTviqT1kxr/view",
      description: "Commercial promotional edit for Mobile Legends combining motion graphics and sound design."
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
      alt: "Mobile Legends vertical YouTube Shorts edit",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1NOL2n2gQREoPEc--F8b0ZsbUdyvbIWnh/view",
      description: "Short-form vertical video edit tailored for YouTube Shorts, TikTok, and Instagram Reels."
    },
    {
      id: "karya-12",
      title: "Starinc — Social Media Campaign Video",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=1hGldMdaxLnpcfM0WE5Rs9gR1luatjj8n&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Starinc social media promotional video",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1hGldMdaxLnpcfM0WE5Rs9gR1luatjj8n/view",
      description: "Social media promotional video production and editing for Starinc."
    },
    {
      id: "karya-13",
      title: "Agritim — Bakara Product Video",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1l9Zyibs0IV9Gj742n49Ttdt4F7sSJGj8&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Agritim Bakara agricultural product video",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1l9Zyibs0IV9Gj742n49Ttdt4F7sSJGj8/view",
      description: "Commercial product highlight video for Agritim Bakara agricultural solution."
    },
    {
      id: "karya-14",
      title: "Agritim — Weiko Product Video",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1OVriKcNauUrpoRLMBExAjDyqI5FBW-8b&sz=w800",
      fallbackThumbnail: "assets/karya-1.webp",
      width: 640,
      height: 360,
      alt: "Agritim Weiko agricultural product video",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1OVriKcNauUrpoRLMBExAjDyqI5FBW-8b/view",
      description: "Educational and promotional video edit for Weiko 330 EC herbicide by Agritim."
    },
    {
      id: "karya-15",
      title: "eFootball — Gaming Montage",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1EACytjoymKlJ2qiWqi05neh15JZMJ5Ih&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "eFootball gaming montage video edit",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1EACytjoymKlJ2qiWqi05neh15JZMJ5Ih/view",
      description: "Beat-synced eFootball gaming montage featuring velocity ramps and visual transitions."
    },
    {
      id: "karya-16",
      title: "Roblox — Short-Form Gaming Edit",
      category: "Video",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=14u3WaQOjsStTLKErZZACgQgowYvREIEa&sz=w800",
      fallbackThumbnail: "assets/karya-2.webp",
      width: 640,
      height: 360,
      alt: "Roblox gaming entertainment video edit",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/14u3WaQOjsStTLKErZZACgQgowYvREIEa/view",
      description: "Fast-paced Roblox gaming content edit optimized for social media retention."
    },
    {
      id: "karya-17",
      title: "Short Film — The Enigmatic Chronicles (AMICTA)",
      category: "Events & Docs",
      type: "video",
      tools: ["Adobe Premiere Pro", "After Effects"],
      thumbnail: "https://drive.google.com/thumbnail?id=1Fk3aA-1p_a1HmpechyuQ0dydNIQzhfeJ&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "The Enigmatic Chronicles AMICTA short film",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1Fk3aA-1p_a1HmpechyuQ0dydNIQzhfeJ/view",
      description: "Narrative short film project 'The Enigmatic Chronicles' produced for the AMICTA competition."
    },
    {
      id: "karya-18",
      title: "Desa Jaga Ruang — Documentary Video",
      category: "Events & Docs",
      type: "video",
      tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
      thumbnail: "https://drive.google.com/thumbnail?id=1ekof2S5XhuzwGXedsAS0rXjnbfNhhfnp&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Desa Jaga Ruang documentary video",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1ekof2S5XhuzwGXedsAS0rXjnbfNhhfnp/view",
      description: "Field documentary filming and post-production edit for Desa Jaga Ruang."
    },
    {
      id: "karya-19",
      title: "Village Community Documentary",
      category: "Events & Docs",
      type: "video",
      tools: ["Adobe Premiere Pro", "CapCut"],
      thumbnail: "https://drive.google.com/thumbnail?id=1W--CzPi2U5yppwxAdv2T5qgci2KiUOIn&sz=w800",
      fallbackThumbnail: "assets/karya-4.webp",
      width: 640,
      height: 360,
      alt: "Village community event documentary video",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1W--CzPi2U5yppwxAdv2T5qgci2KiUOIn/view",
      description: "On-location event coverage and highlight documentary for a local community program."
    },

    // --- GRAPHIC DESIGN (18 WORKS) ---
    {
      id: "karya-20",
      title: "Best Concept Art — Srikandhi The Exile",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-1.jpg",
      fullImage: "assets/karya-desain-1.jpg",
      width: 960,
      height: 960,
      alt: "Best of the Best Concept Art poster — Srikandhi The Exile",
      description: "Award feature poster design for Best of the Best Concept Art — Srikandhi The Exile."
    },
    {
      id: "karya-21",
      title: "Burger Promo Poster — Origin Altaste",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-2.jpg",
      fullImage: "assets/karya-desain-2.jpg",
      width: 768,
      height: 960,
      alt: "Origin Altaste Burger promotional poster design",
      description: "Commercial F&B promotional poster with bold typography and appetizing warm color grading."
    },
    {
      id: "karya-22",
      title: "Short Film Poster — AFRAID",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-desain-3.jpg",
      fullImage: "assets/karya-desain-3.jpg",
      width: 960,
      height: 960,
      alt: "Official poster for short film AFRAID",
      description: "Official promotional poster for the short film AFRAID (credited as Film Editor)."
    },
    {
      id: "karya-23",
      title: "Mobile App UI Showcase — Fotogenic Photobooth",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "Canva"],
      thumbnail: "assets/karya-desain-4.jpg",
      fullImage: "assets/karya-desain-4.jpg",
      width: 960,
      height: 540,
      alt: "Fotogenic Photobooth mobile app landing page design",
      description: "Mobile UI presentation and landing page showcase for an interactive photobooth app."
    },
    {
      id: "karya-24",
      title: "Product Poster — Weiko Herbicide (Agritim)",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-5.jpg",
      fullImage: "assets/karya-desain-5.jpg",
      width: 640,
      height: 960,
      alt: "Agritim Weiko 330 EC product promotional poster",
      description: "Product marketing poster created for Agritim's Weiko 330 EC agricultural line."
    },
    {
      id: "karya-25",
      title: "Product Poster — Zhenshi (Agritim)",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "assets/karya-desain-7.jpg",
      fullImage: "assets/karya-desain-7.jpg",
      width: 678,
      height: 960,
      alt: "Agritim Zhenshi product promotional poster",
      description: "Clean informational product poster created for Agritim's Zhenshi brand campaign."
    },
    {
      id: "karya-26",
      title: "Best Illustration Showcase",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=14-vjBLlHfVBI6apKh8jvIvGi3tEiGUbo&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=14-vjBLlHfVBI6apKh8jvIvGi3tEiGUbo&sz=w1400",
      width: 800,
      height: 800,
      alt: "Best Illustration visual publication design",
      description: "Editorial spotlight graphic created for Best Illustration recognition."
    },
    {
      id: "karya-27",
      title: "VR Museum Arkheofosil — Key Visual",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1XWXtlYilm4jY_mCyvq97wsA5S8CtX7rz&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1XWXtlYilm4jY_mCyvq97wsA5S8CtX7rz&sz=w1400",
      width: 800,
      height: 600,
      alt: "VR Museum Arkheofosil exhibition key visual",
      description: "Promotional visual identity created for the VR Museum Arkheofosil virtual exhibition."
    },
    {
      id: "karya-28",
      title: "AR / VR Technology Graphic",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1XjyncWEvbE6o54xHTvFPsqmBo1MoVrvB&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1XjyncWEvbE6o54xHTvFPsqmBo1MoVrvB&sz=w1400",
      width: 800,
      height: 600,
      alt: "Augmented and Virtual Reality themed graphic design",
      description: "Digital publication artwork centered on Augmented & Virtual Reality innovation."
    },
    {
      id: "karya-29",
      title: "Main Welcome Gate — Event Signage",
      category: "Graphic Design",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1VDuPR2U70y9vqnbs0fmxfK6vZPohzwEN&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1VDuPR2U70y9vqnbs0fmxfK6vZPohzwEN&sz=w1400",
      width: 800,
      height: 600,
      alt: "Large-format event Welcome Gate print design",
      description: "Large-format print-ready Welcome Gate archway design for a live event venue."
    },
    {
      id: "karya-30",
      title: "National Seminar Poster",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1uvuah1dAmtqXJkc69JIocPl6TCd4xBwD&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1uvuah1dAmtqXJkc69JIocPl6TCd4xBwD&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Event seminar promotional poster design",
      description: "Structured promotional poster for a seminar with clear visual hierarchy."
    },
    {
      id: "karya-31",
      title: "Event Street Banner (Umbul-Umbul)",
      category: "Graphic Design",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1fCoyk91EYJJMAlcSmRcQa6Q3yA70YINu&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1fCoyk91EYJJMAlcSmRcQa6Q3yA70YINu&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Outdoor vertical event banner design",
      description: "Print-ready vertical outdoor promotional banner designed for high street visibility."
    },
    {
      id: "karya-32",
      title: "AMICTA Event ID Card",
      category: "Graphic Design",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1DNF1YZ_VR2a_yQwz7E3CaxevahnuiWls&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1DNF1YZ_VR2a_yQwz7E3CaxevahnuiWls&sz=w1400",
      width: 800,
      height: 1000,
      alt: "AMICTA committee and participant lanyard ID card design",
      description: "Official event credential and lanyard badge design for AMICTA."
    },
    {
      id: "karya-33",
      title: "Live Stream Broadcast Overlay",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1nblEBgtmSZo9NJfkuwu65OULqJDTnnGP&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1nblEBgtmSZo9NJfkuwu65OULqJDTnnGP&sz=w1400",
      width: 800,
      height: 450,
      alt: "Broadcast live streaming graphic overlay",
      description: "Custom broadcast frame and on-screen graphics package for live streaming."
    },
    {
      id: "karya-34",
      title: "Ndlogok Event Poster",
      category: "Graphic Design",
      type: "image",
      tools: ["Photoshop", "CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1Wqp1bWvLY0h5m_0W1uZk08EtYz42_h55&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1Wqp1bWvLY0h5m_0W1uZk08EtYz42_h55&sz=w1400",
      width: 800,
      height: 1000,
      alt: "Ndlogok promotional event poster",
      description: "Expressive typographic event poster designed for digital and print distribution."
    },
    {
      id: "karya-35",
      title: "Semnas KOMA — Event Logo",
      category: "Graphic Design",
      type: "image",
      tools: ["CorelDRAW"],
      thumbnail: "https://drive.google.com/thumbnail?id=1KkhwMaNtcG7KXrfSsK353dwA19QIWXp0&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1KkhwMaNtcG7KXrfSsK353dwA19QIWXp0&sz=w1200",
      width: 800,
      height: 800,
      alt: "Semnas KOMA event identity logo design",
      description: "Official logo mark designed for the KOMA National Seminar."
    },
    {
      id: "karya-36",
      title: "Apparel & T-Shirt Merchandise",
      category: "Graphic Design",
      type: "image",
      tools: ["CorelDRAW", "Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1yUUywNL-oxDk3fcD07IYNy1qFHP4QaeP&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1yUUywNL-oxDk3fcD07IYNy1qFHP4QaeP&sz=w1400",
      width: 800,
      height: 800,
      alt: "Custom apparel and shirt graphic mockup",
      description: "Production-ready custom apparel graphics and shirt presentation mockup."
    },
    {
      id: "karya-37",
      title: "Official Event Certificate",
      category: "Graphic Design",
      type: "image",
      tools: ["CorelDRAW", "Canva"],
      thumbnail: "https://drive.google.com/thumbnail?id=1btjoJ3620B8WFBWfK8YRnR-4KbRmHscR&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1btjoJ3620B8WFBWfK8YRnR-4KbRmHscR&sz=w1400",
      width: 800,
      height: 560,
      alt: "Formal award certificate print layout",
      description: "Clean, formal print-ready certificate layout designed for event participants and speakers."
    },

    // --- PHOTO EDITING & MANIPULATION (9 WORKS + BEFORE/AFTER SLIDER) ---
    {
      id: "karya-38",
      title: "Portrait Skin Retouching — Before / After",
      category: "Photo Editing",
      type: "before-after",
      tools: ["Photoshop"],
      beforeImage: "assets/karya-8-before.jpg",
      afterImage: "assets/karya-8-after.jpg",
      beforeLabel: "Before",
      afterLabel: "After",
      width: 600,
      height: 600,
      alt: "Before and after portrait skin retouching comparison by Moch Sholeh",
      description: "Drag the divider line to compare natural skin retouching and tone cleanup in Adobe Photoshop."
    },
    {
      id: "karya-39",
      title: "Photo Manipulation — ONIC Champion MPL ID S15",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-2.jpg",
      fullImage: "assets/karya-foto-2.jpg",
      width: 768,
      height: 960,
      alt: "ONIC Champion MPL ID Season 15 esports photo manipulation poster",
      description: "Multi-subject compositing, golden rim lighting, and 3D title treatment for ONIC MPL ID S15."
    },
    {
      id: "karya-40",
      title: "Matchday Edit — Indonesia vs China",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-4.jpg",
      fullImage: "assets/karya-foto-4.jpg",
      width: 768,
      height: 960,
      alt: "Indonesia vs China football matchday poster manipulation",
      description: "High-contrast football matchday compositing and red atmospheric color grading."
    },
    {
      id: "karya-41",
      title: "Matchday Edit — Real Madrid vs Juventus",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-desain-6.jpg",
      fullImage: "assets/karya-desain-6.jpg",
      width: 768,
      height: 960,
      alt: "Real Madrid vs Juventus Club World Cup photo manipulation poster",
      description: "Stadium blending, dramatic lighting, and player compositing for a Club World Cup matchday poster."
    },
    {
      id: "karya-42",
      title: "Photo Manipulation — UCL Final Inter vs PSG",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-1.jpg",
      fullImage: "assets/karya-foto-1.jpg",
      width: 768,
      height: 960,
      alt: "UEFA Champions League Final Inter Milan vs PSG photo manipulation",
      description: "Multi-player compositing and deep blue stadium color grading for the UEFA Champions League Final."
    },
    {
      id: "karya-43",
      title: "Photo Collage — PSG Champions of Europe",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-3.jpg",
      fullImage: "assets/karya-foto-3.jpg",
      width: 768,
      height: 960,
      alt: "PSG Champions of Europe team photo collage poster",
      description: "Full-squad celebration collage with glowing edge lighting and dynamic confetti effects in Photoshop."
    },
    {
      id: "karya-44",
      title: "Photo Manipulation — Pancasila Day Tribute",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "assets/karya-foto-5.jpg",
      fullImage: "assets/karya-foto-5.jpg",
      width: 768,
      height: 960,
      alt: "Indonesian Pancasila Day photo manipulation poster",
      description: "Atmospheric matte-painting style photo manipulation commemorating Indonesia's Pancasila Day."
    },
    {
      id: "karya-45",
      title: "Matchday Edit — Man United vs Tottenham",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1m5Hse7upfarAVOoPvV-96DECn3cf8E6t&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1m5Hse7upfarAVOoPvV-96DECn3cf8E6t&sz=w1400",
      width: 768,
      height: 960,
      alt: "Manchester United vs Tottenham football matchday poster",
      description: "Sports photo compositing and stylized color grading for a football matchday graphic."
    },
    {
      id: "karya-46",
      title: "Matchday Edit — Germany vs Portugal",
      category: "Photo Editing",
      type: "image",
      tools: ["Photoshop"],
      thumbnail: "https://drive.google.com/thumbnail?id=1sqvXAXAgE6t8LtFkU9nzOmWHtvXlzIp3&sz=w800",
      fullImage: "https://drive.google.com/thumbnail?id=1sqvXAXAgE6t8LtFkU9nzOmWHtvXlzIp3&sz=w1400",
      width: 768,
      height: 960,
      alt: "Germany vs Portugal international football matchday graphic",
      description: "Player cutout blending, background textures, and bold matchday typography."
    }
  ],

  // --------------------------------------------------------------------------
  // 3A. INSTAGRAM EMBEDS (Disabled so all portfolio playback stays pure video)
  // --------------------------------------------------------------------------
  instagramWorks: [],

  // --------------------------------------------------------------------------
  // 3B. MANAGED BRAND SOCIAL ACCOUNTS (INSTAGRAM & TIKTOK)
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
      role: "Reels Scripts, Storyboards & Carousels",
      instagramHandle: "@lembarpintarcanva",
      instagramUrl: "https://www.instagram.com/lembarpintarcanva/",
      tiktokHandle: "@lembarpintar",
      tiktokUrl: "https://www.tiktok.com/@lembarpintar"
    }
  ],

  // --------------------------------------------------------------------------
  // 4. 2026 EVENT EXPERIENCE (MISSION PATH TIMELINE)
  // --------------------------------------------------------------------------
  events: [
    {
      id: "event-1",
      name: "Nganjuk Mantu 2026",
      role: "DIT (Data Wrangler / Media Backup) & After-Movie Video Editor",
      year: "2026",
      task: "Served as on-site Digital Imaging Technician (Data Wrangler), organizing and backing up all raw camera and drone footage while editing the official event after movie.",
      thumbnail: "https://drive.google.com/thumbnail?id=1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm&sz=w800",
      fallbackThumbnail: "assets/event-1.webp",
      width: 640,
      height: 360,
      alt: "Nganjuk Mantu 2026 Documentation",
      planetColor: "#22d3ee",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1col1HsIlUdd6g-UQH21O5CAXVfdD5HYm/view"
    },
    {
      id: "event-2",
      name: "Tago Festival",
      role: "Volunteer — Lead Videographer & After-Movie Editor",
      year: "2026",
      task: "Volunteered as the sole on-site videographer capturing the entire Tago Festival lineup from start to finish, and edited the official festival after movie.",
      thumbnail: "assets/event-tago.jpg",
      width: 750,
      height: 750,
      alt: "Tago Festival 2026 Official Poster",
      planetColor: "#a855f7",
      externalUrl: "https://www.instagram.com/reel/DgbxqamxgvP/"
    },
    {
      id: "event-3",
      name: "Sparkling Nganjuk Carnival",
      role: "Volunteer — Media Team, Documentation & Video Editor",
      year: "2026",
      task: "Joined the volunteer Media & Documentation team to shoot live parade coverage on the ground and edit promotional clips and the official carnival after movie.",
      thumbnail: "https://drive.google.com/thumbnail?id=1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn&sz=w800",
      fallbackThumbnail: "assets/event-3.webp",
      width: 640,
      height: 360,
      alt: "Sparkling Nganjuk Carnival 2026 Documentation",
      planetColor: "#38bdf8",
      videoType: "gdrive",
      videoSrc: "https://drive.google.com/file/d/1QKpxUXHNBKO3FVa7wfqZtFzNlcB9cLZn/view"
    }
  ],

  // --------------------------------------------------------------------------
  // 5. STUDIO: MAD STUDIO PRINT
  // --------------------------------------------------------------------------
  shop: {
    name: "MAD STUDIO PRINT",
    tagline: "Photo studio, photo printing, ID photos, and print services in Nganjuk, East Java.",

    reviews: {
      score: 5.0,
      scoreDisplay: "5.0",
      count: 13,
      label: "Google reviews"
    },

    address: "Jl. Bojonegoro, Talang, Kec. Rejoso, Kabupaten Nganjuk, Jawa Timur 64453, Indonesia",

    hours: {
      openLabel: "06:30",
      closeLabel: "22:00",
      openHour: 6.5,
      closeHour: 22
    },

    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Mad%20Studio%20Print%20Rejoso%20Nganjuk&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsRouteUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Mad+Studio+Print+Rejoso+Nganjuk",

    instagramHandle: "@madstudioprint",
    instagramUrl: "https://www.instagram.com/madstudioprint/",

    whatsappNumber: "6287862794753",
    whatsappMessage: "Hello MAD STUDIO PRINT, I would like to inquire about your services...",

    // 9 Services (3x3 desktop flip cards)
    services: [
      {
        title: "Print & Photocopy",
        icon: "printer",
        description:
          "Fast, crisp black-and-white or full-color document printing and photocopying for schoolwork, office reports, and daily paperwork."
      },
      {
        title: "Photo Printing",
        icon: "photo",
        description:
          "Sharp, vibrant photo prints in multiple sizes for personal memories, family portraits, and keepsakes."
      },
      {
        title: "ID & Passport Photos",
        icon: "id-card",
        description:
          "Clean ID and passport photos for diplomas, job applications, and official records—also available on-call directly at schools or your location."
      },
      {
        title: "Laminating",
        icon: "layers",
        description:
          "Durable, neat laminating for important documents—from ID cards up to F4 size such as birth certificates, diplomas, and academic transcripts."
      },
      {
        title: "Video & Event Coverage",
        icon: "video",
        description:
          "End-to-end videography and post-production editing for events, community gatherings, or personal occasions using a Sony a6400 mirrorless camera and iPhone 12."
      },
      {
        title: "UKIN PPG Teacher Video",
        icon: "video",
        description:
          "On-site classroom filming for teacher certification exams (UKIN PPG) using Sony a6400, complete with clean, compliant editing ready for submission.",
        linkUrl: "https://www.instagram.com/reel/DgIkwiDRqJn/",
        linkLabel: "Watch Sample on IG ↗"
      },
      {
        title: "Product Photography",
        icon: "box",
        description:
          "Clean, appealing product photography for small businesses (SMEs) and online stores—available in-studio or on-site at your business."
      },
      {
        title: "Graduation & Wedding Photo",
        icon: "camera",
        description:
          "Warm, natural graduation and wedding photography at friendly rates—handled with care and dedication to preserve your meaningful moments."
      },
      {
        title: "Invitation Printing",
        icon: "mail",
        description:
          "Custom invitation printing for weddings, celebrations, and family gatherings—custom sizes and designs tailored to your style and budget."
      }
    ],

    // Field proof for UKIN PPG Teacher Video Service
    ukinProof: {
      title: "UKIN PPG Teacher Video Documentation",
      subtitle:
        "Real on-site classroom filming using a Sony a6400 mirrorless camera on tripod, complete with clean post-production editing ready for exam upload.",
      reelUrl: "https://www.instagram.com/reel/DgIkwiDRqJn/",
      reelLabel: "Watch UKIN Sample on Instagram ↗",
      photos: [
        {
          id: "ukin-1",
          title: "UKIN PPG Classroom Shoot — Session 1",
          thumbnail: "assets/ukin-1.jpg",
          fullImage: "assets/ukin-1.jpg",
          width: 421,
          height: 960,
          alt: "Filming a UKIN PPG teacher certification class with a Sony a6400 mirrorless camera",
          description: "On-site classroom filming for UKIN PPG teaching practice using a Sony a6400 mirrorless camera."
        },
        {
          id: "ukin-2",
          title: "UKIN PPG Classroom Shoot — Session 2",
          thumbnail: "assets/ukin-2.jpg",
          fullImage: "assets/ukin-2.jpg",
          width: 540,
          height: 960,
          alt: "Live framing monitor on Sony a6400 during a classroom shoot",
          description: "Tripod-stabilized framing and live monitoring to capture clear teaching interactions and classroom audio."
        },
        {
          id: "ukin-3",
          title: "UKIN PPG Classroom Shoot — Session 3",
          thumbnail: "assets/ukin-3.jpg",
          fullImage: "assets/ukin-3.jpg",
          width: 540,
          height: 960,
          alt: "Full classroom teaching coverage with Sony a6400 setup",
          description: "Complete lesson recording from opening to closing, ready for structured UKIN PPG editing."
        }
      ]
    },

    gallery: []
  },

  // --------------------------------------------------------------------------
  // 6. EXPERIENCE & EDUCATION TIMELINE (Newest to Oldest)
  // --------------------------------------------------------------------------
  experience: [
    {
      title: "Nganjuk Mantu 2026",
      role: "DIT (Data Wrangler) & After-Movie Video Editor",
      year: "2026"
    },
    {
      title: "Tago Festival",
      role: "Volunteer — Lead Videographer & After-Movie Editor",
      year: "2026"
    },
    {
      title: "Sparkling Nganjuk Carnival",
      role: "Volunteer — Media Team, Documentation & Video Editor",
      year: "2026"
    },
    {
      title: "PT. Kong Akademi",
      role: "Content Creator (Multi-Brand Social Media)",
      year: "Sep 2025 – Jul 2026"
    },
    {
      title: "Shopee Indonesia",
      role: "Customer Service Inbound Call (3 Months)",
      year: "Jul – Sep 2025"
    },
    {
      title: "PT. Dipdop Universe",
      role: "Graphic Design Intern",
      year: "Jun – Jul 2025"
    },
    {
      title: "CV. Parama Creative",
      role: "Freelance Creative Designer",
      year: "2024 – 2025"
    },
    {
      title: "Universitas AMIKOM Yogyakarta",
      role: "B.Sc. in Information Technology (Visual Effects)",
      year: "Graduated 2025"
    }
  ]
};
