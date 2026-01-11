// Mock data untuk Nextera Web

export const projects = [
  {
    id: 1,
    name: 'Nextera F&B',
    type: 'Landing Page',
    stack: 'React, Tailwind',
    focus: 'Mobile First & Performance'
  },
  {
    id: 2,
    name: 'Travel Booking UI',
    type: 'Website Concept',
    stack: 'Next.js',
    focus: 'UX & SEO Structure'
  },
  {
    id: 3,
    name: 'Company Profile Pro',
    type: 'Business Website',
    stack: 'Vue & Nuxt',
    focus: 'Clean Design & Speed'
  }
]

export const services = [
  {
    id: 1,
    category: "Landing Page Website",
    description: "Website satu halaman fokus konversi",
    packages: [
      {
        id: "lp-basic",
        name: "Basic",
        price: "Rp 1.500.000",
        features: [
          "1 halaman",
          "Desain clean",
          "Mobile-friendly",
          "Fast loading"
        ],
        suitable: ["Personal branding", "Produk sederhana", "UMKM baru"]
      },
      {
        id: "lp-pro",
        name: "Pro",
        price: "Rp 3.000.000",
        features: [
          "1 halaman + section custom",
          "SEO optimization",
          "Animasi ringan",
          "Fast loading",
          "Mobile-first"
        ],
        suitable: ["Bisnis online", "Jasa profesional", "Campaign marketing"]
      },
      {
        id: "lp-advanced",
        name: "Advanced",
        price: "Rp 5.500.000",
        features: [
          "Custom design full",
          "High performance optimization",
          "Advanced SEO",
          "Custom animations",
          "Priority support"
        ],
        suitable: ["Brand serius", "Ads traffic", "Conversion-focused business"]
      }
    ]
  },
  {
    id: 2,
    category: "Company Profile Website",
    description: "Website profesional untuk perusahaan",
    packages: [
      {
        id: "cp-basic",
        name: "Basic",
        price: "Rp 2.500.000",
        features: [
          "3-5 halaman",
          "Company overview",
          "Mobile-friendly",
          "Contact form"
        ],
        suitable: ["UMKM", "Bisnis lokal", "Startup awal"]
      },
      {
        id: "cp-pro",
        name: "Pro",
        price: "Rp 5.000.000",
        features: [
          "5-8 halaman",
          "SEO structure",
          "Custom layout",
          "Blog/News section",
          "Analytics integration"
        ],
        suitable: ["Perusahaan profesional", "Agency", "Brand resmi"]
      },
      {
        id: "cp-advanced",
        name: "Advanced",
        price: "Rp 9.000.000",
        features: [
          "Custom UI/UX",
          "Advanced SEO",
          "Performance optimization",
          "Multi-language support",
          "CMS integration"
        ],
        suitable: ["Corporate", "Brand besar", "Bisnis skala nasional"]
      }
    ]
  },
  {
    id: 3,
    category: "Travel & Tour Website",
    description: "Website khusus bisnis travel & tour",
    packages: [
      {
        id: "tt-basic",
        name: "Basic",
        price: "Rp 3.000.000",
        features: [
          "Company profile travel",
          "Daftar paket tour",
          "WhatsApp booking",
          "Gallery foto"
        ],
        suitable: ["Travel kecil", "Open trip lokal"]
      },
      {
        id: "tt-pro",
        name: "Pro",
        price: "Rp 6.000.000",
        features: [
          "Paket tour detail",
          "Form booking",
          "SEO optimization",
          "Payment gateway",
          "Review system"
        ],
        suitable: ["Travel menengah", "Tour reguler"]
      },
      {
        id: "tt-advanced",
        name: "Advanced",
        price: "Rp 12.000.000",
        features: [
          "Custom system",
          "Booking management",
          "Advanced SEO",
          "Multi-payment",
          "Admin dashboard"
        ],
        suitable: ["Travel profesional", "Tour internasional", "Brand travel serius"]
      }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Budi Santoso",
    company: "Santoso Furniture",
    role: "Owner",
    rating: 5,
    text: "Website dari Nextera Web sangat cepat dan profesional. Orderan naik 40% sejak website launching!",
    avatar: "BS"
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    company: "Hijab Fashion Store",
    role: "Founder",
    rating: 5,
    text: "Desainnya modern dan mobile-friendly. Customer jadi lebih percaya dengan bisnis saya. Recommended!",
    avatar: "SN"
  },
  {
    id: 3,
    name: "Ahmad Fauzi",
    company: "Bali Adventure Tour",
    role: "CEO",
    rating: 5,
    text: "Website travel kami sekarang lebih mudah diakses dan booking meningkat signifikan. Terima kasih Nextera!",
    avatar: "AF"
  },
  {
    id: 4,
    name: "Diana Putri",
    company: "Diana Consulting",
    role: "Managing Director",
    rating: 5,
    text: "Profesional dan responsif. Website company profile kami sekarang terlihat sangat kredibel di mata klien.",
    avatar: "DP"
  }
];

export const features = [
  {
    id: 1,
    title: "Fast Loading",
    description: "Website super cepat dengan optimasi performa maksimal",
    icon: "zap"
  },
  {
    id: 2,
    title: "SEO Friendly",
    description: "Mudah ditemukan di Google dengan struktur SEO terbaik",
    icon: "search"
  },
  {
    id: 3,
    title: "Mobile First",
    description: "Sempurna di semua perangkat, prioritas mobile experience",
    icon: "smartphone"
  },
  {
    id: 4,
    title: "Modern Design",
    description: "Desain clean, modern, dan profesional untuk bisnis Anda",
    icon: "layout"
  }
];

export const whatsappNumber = "62895411252300"; // Mock WhatsApp number
export const whatsappMessage = "Halo Nextera Web! Saya tertarik untuk konsultasi pembuatan website.";
