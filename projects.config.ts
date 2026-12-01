/**
 * =========================================================================
 * KONFIGURASI PROJEK & PORTOFOLIO - JULIUS MARSELINUS
 * =========================================================================
 * File ini memuat 4 proyek riil yang telah dibangun dan diuji:
 * 1. Dapur Twin (C:\gtnich)
 * 2. ISFEST UMN (C:\Isfest)
 * 3. BridgeU (C:\BridgeU)
 * 4. GATE (C:\Kampus\Group 1 GATE - IS556 A - WDD - Code)
 * =========================================================================
 */

export interface ProjectItem {
  id: string              // Slug URL (huruf kecil tanpa spasi)
  projectType?: 'software' | 'data' // Tipe proyek: software web atau data/ML/DL
  title: string           // Nama projek
  subtitle: string        // Tagline / Deskripsi singkat
  category: string        // Kategori projek
  year: string            // Tahun pembuatan
  role: string            // Peran pengembang
  team: string            // Tim / Pengembang
  framework: string       // Framework utama
  language: string        // Bahasa pemrograman
  database: string        // Database & storage engine
  liveUrl?: string        // Link Live URL aktif atau demo repo
  githubUrl?: string      // Link repository GitHub
  previewImage?: string   // Path screenshot di folder public
  certificateImage?: string // Path sertifikat penghargaan di folder public
  certificateInfo?: {     // Detail sertifikat penghargaan
    badge: string
    year: string
    title: string
    event: string
    recipient: string
    verifier: string
  }
  galleryImages?: string[]  // Path gambar gallery di folder public
  tags: string[]          // Tech stack & tools
  description: string     // Ringkasan singkat kartu depan
  overview: string        // Penjelasan komprehensif studi kasus
  problem: string         // Masalah riil yang diselesaikan
  solution: string        // Solusi arsitektur yang dibangun
  features: {             // Fitur utama projek
    title: string
    description: string
  }[]
  metrics?: {             // Metrik ringkas tampilan mockup
    label: string
    value: string
  }[]
}

// =========================================================================
// DAFTAR PROJEK RIIL (Dapur Twin, ISFEST UMN, BridgeU, GATE)
// =========================================================================
export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'dapurtwin',
    title: 'Dapur Twin',
    subtitle: 'Kitchen Ops, POS & Automated HPP Management',
    category: 'F&B Operations & POS Platform',
    year: '2026',
    role: 'Full-stack Developer',
    team: 'Julius Marselinus, Kevin Sakia, Audrey Imanuella',
    framework: 'Next.js 16 · React 19',
    language: 'TypeScript',
    database: 'Supabase (PostgreSQL)',
    liveUrl: 'https://dapurtwin.vercel.app/',
    githubUrl: 'https://github.com/juliusmarselinus/gtnich',
    previewImage: '/dapurtwin-preview.jpg',
    certificateImage: '/dapurtwin-certificate.jpg',
    certificateInfo: {
      badge: 'JUARA 1 NASIONAL',
      year: '2026',
      title: 'Juara 1 Web Development',
      event: 'Garda Tech National Innovation Competition (GTNIC) 2026',
      recipient: 'Julius Marselinus',
      verifier: 'Garda Tech · 14 November 2026',
    },
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase (PostgreSQL)', 'Recharts', 'Midtrans QRIS', 'Resend API'],
    description: 'Sistem operasional dapur & POS kasir terpadu untuk UMKM kuliner: pemesanan mandiri via QR meja, pemotongan stok otomatis berbasis resep (BOM), kalkulator HPP instan, AI OCR scan nota, dan analitik penjualan.',
    overview: 'Dapur Twin adalah platform operasional kuliner modern yang mengatasi ketidakpastian stok bahan baku, resep yang belum terstandarisasi, serta kesulitan menghitung margin dan HPP (Harga Pokok Penjualan) per porsi. Mengintegrasikan alur pemesanan mandiri pelanggan via QR meja dengan Kitchen Display System (KDS), kasir POS multi-channel, pemotongan stok otomatis dari resep gudang, serta maskot interaktif Dapi yang responsif terhadap data dapur secara real-time.',
    problem: 'Pencatatan manual stok bahan dan pesanan meja rentan memicu selisih stok, pemborosan bahan baku (waste), ketidaktahuan margin profit aktual per porsi sajian, serta antrean pesanan yang terfragmentasi di kasir.',
    solution: 'Membangun arsitektur web modern yang menghubungkan modul Self-Order QR meja dengan pembayaran QRIS Dinamis Midtrans, sinkronisasi antrean pesanan ke KDS dapur, engine konversi satuan takaran resep, pemindaian struk belanja pasar via AI OCR Vision, dan visualisasi tren penjualan Recharts.',
    features: [
      {
        title: 'Self-Order QR Meja & QRIS Dinamis',
        description: 'Pelanggan memindai QR code di meja untuk membuka katalog menu interaktif dan membayar instan via QRIS Midtrans atau bayar di kasir dengan struk email otomatis via Resend.'
      },
      {
        title: 'Kitchen Display System & Auto-BOM',
        description: 'Papan antrean dapur real-time dengan indikator kesiapan bahan resep. Stok gudang otomatis terpotong saat pesanan selesai berdasarkan Bill of Materials (BOM).'
      },
      {
        title: 'Kalkulator HPP, AI OCR & Laporan Recharts',
        description: 'Penghitungan modal bahan dan margin profit secara live, digitalisasi nota belanja fisik pasar via AI OCR Vision, serta visualisasi data omzet dan performa menu interaktif.'
      }
    ],
    metrics: [
      { label: 'Inventory', value: 'Auto-BOM' },
      { label: 'Ordering Flow', value: 'Zero-Queue QR' },
      { label: 'Analytics', value: 'Live Recharts' }
    ]
  },
  {
    id: 'isfestumn',
    title: 'ISFEST UMN',
    subtitle: 'National Tech Festival, Multi-Competition & 3D Interactive Portal',
    category: 'National Event Platform',
    year: '2026',
    role: 'Full-stack & 3D Web Engineer',
    team: 'Julius Marselinus, Kevin Sakia',
    framework: 'Next.js 16 · Three.js',
    language: 'TypeScript',
    database: 'Supabase & AWS S3',
    liveUrl: 'https://isfestumn.my.id',
    githubUrl: 'https://github.com/isfestival2026/Isfest',
    previewImage: '/isfestumn-preview.jpg',
    tags: ['Next.js 16', 'Three.js / React Three Fiber', 'TypeScript', 'Supabase (PostgreSQL)', 'AWS S3', 'Tailwind CSS'],
    description: 'Portal resmi festival teknologi berskala nasional: platform registrasi multi-lomba (Data Competition & UI/UX), unggah berkas karya aman via AWS S3 Presigned URLs, sistem tiket seminar berbayar, dan maskot 3D interaktif.',
    overview: 'ISFEST UMN adalah portal digital berskala besar yang menaungi rangkaian kompetisi teknologi nasional dan seminar dengan ribuan partisipan dari berbagai universitas di Indonesia. Dibangun dengan fokus pada keandalan upload data bervolume tinggi, visualisasi 3D Three.js interaktif, dashboard multi-role panitia, serta sinkronisasi data Google Sheets otomatis.',
    problem: 'Pendaftaran massal dengan berkas perlombaan berukuran besar rawan gagal kirim jika diproses langsung lewat server reguler, disertai kebutuhan verifikasi bertingkat panitia (LO & BPH), serta sistem check-in dan tiket doorprize seminar secara realtime.',
    solution: 'Menerapkan arsitektur upload terdistribusi via AWS S3 Signed URLs langsung dari browser peserta, sistem dashboard administrasi multi-role (BPH, LO, Akademik, Regis, Vault kas/denda), database realtime Supabase, integrasi visual 3D Three.js, dan sinkronisasi Google Sheets.',
    features: [
      {
        title: 'Arena Lomba & AWS S3 Direct Upload',
        description: 'Portal submission karya Data Competition dan UI/UX Design dengan URL unggah terenkripsi langsung ke AWS S3 bucket secara aman dan cepat.'
      },
      {
        title: 'Dashboard Administrasi Multi-Role',
        description: 'Panel terpadu untuk verifikasi tim peserta oleh LO, validasi pembayaran, pencatatan kas/denda divisi (Vault), dan rekapitulasi data dinamis.'
      },
      {
        title: 'Visual 3D Three.js & Seminar Engine',
        description: 'Pengalaman interaktif 3D menggunakan React Three Fiber, sistem ticketing seminar dinamis, check-in kehadiran peserta, dan kupon undian doorprize.'
      }
    ],
    metrics: [
      { label: 'Storage', value: 'AWS S3 Direct' },
      { label: 'Visual', value: 'Three.js 3D' },
      { label: 'Multi-Role', value: 'Granular RBAC' }
    ]
  },
  {
    id: 'isfest2027',
    projectType: 'software',
    title: 'ISFEST 2027',
    subtitle: 'The Nine Trails Adventure — Interactive Festival & Panitia Ecosystem',
    category: 'National Event Platform',
    year: '2026',
    role: 'Full-stack Developer',
    team: 'Julius Marselinus',
    framework: 'Next.js 16 · React 19 · Framer Motion',
    language: 'TypeScript',
    database: 'Supabase (PostgreSQL) & AWS S3',
    liveUrl: 'https://isfest2027.vercel.app/',
    previewImage: '/isfest2027-preview.jpg',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Framer Motion', 'Supabase (PostgreSQL)', 'AWS S3'],
    description: 'Portal resmi ISFEST 2027 bertema "The Nine Trails Adventure": pengalaman visual parallax interaktif dengan audio ambient, pendaftaran lomba & divisi, serta sistem kas, funding, dan oprec panitia terproteksi.',
    overview: 'ISFEST 2027 adalah platform digital generasi berikutnya untuk festival teknologi dan informasi bertema "The Nine Trails Adventure". Menggabungkan antarmuka imersif (ParallaxHero, JungleTransition, RiverFlowEffect, dan audio air terjun interaktif) dengan sistem operasional panitia end-to-end mulai dari pendaftaran lomba/peserta, manajemen divisi, rekrutmen panitia (Oprec), hingga pelacakan kas & funding antar koordinator dan anggota.',
    problem: 'Pengelolaan acara kepanitiaan berskala besar sering terpecah antara website publikasi peserta dan spreadsheet internal untuk urusan kas, denda, serta seleksi oprec panitia.',
    solution: 'Membangun aplikasi Next.js 16 + Supabase PostgreSQL & AWS S3 yang menyatukan portal publik interaktif (/lomba, /divisi, /daftar) dengan panel admin terproteksi (/admin/oprec, /admin/panitia, /admin/kas, /admin/funding) serta halaman kas anggota (/kas) secara real-time.',
    features: [
      {
        title: 'Immersive Visual & Parallax Adventure',
        description: 'Hero parallax berlapis, transisi bertema hutan (JungleTransition), efek aliran sungai (RiverFlowEffect), serta kontrol audio ambient air terjun untuk pengalaman eksplorasi yang hidup.'
      },
      {
        title: 'Portal Lomba, Divisi & Registrasi S3',
        description: 'Katalog informasi lomba dan divisi kepanitiaan lengkap dengan modal detail interaktif serta alur pendaftaran terhubung API (/api/register) dan penyimpanan berkas AWS S3.'
      },
      {
        title: 'Sistem Kas, Funding & Admin Oprec Terproteksi',
        description: 'Panel khusus anggota, koordinator, dan admin untuk memantau setoran kas, denda, assignment funding, serta manajemen seleksi panitia (Oprec) berbasis autentikasi.'
      }
    ],
    metrics: [
      { label: 'Architecture', value: 'Next.js 16 + S3' },
      { label: 'Experience', value: 'Parallax & Audio' },
      { label: 'Operations', value: 'Kas & Oprec Hub' }
    ]
  },
  {
    id: 'bridegu',
    title: 'BridgeU',
    subtitle: 'University & Industry Collaboration Platform',
    category: 'Collaboration & Talent Ecosystem',
    year: '2026',
    role: 'Full-stack & Frontend Engineer',
    team: 'Julius Marselinus, Kevin Sakia, Audrey Imanuella',
    framework: 'Next.js 16 · React 19',
    language: 'TypeScript',
    database: 'Supabase (PostgreSQL)',
    liveUrl: 'https://bridgeu.vercel.app/',
    githubUrl: 'https://github.com/juliusmarselinus/BridgeU',
    previewImage: '/bridgeu-preview.png',
    certificateImage: '/bridgeu-certificate.png',
    certificateInfo: {
      badge: 'JUARA 2 NASIONAL',
      year: '2026',
      title: 'Software Development Competition',
      event: 'INSPIRE 1.0 · Universitas Bunda Mulia',
      recipient: 'Julius Marselinus',
      verifier: 'Diverifikasi oleh SPMI Universitas Bunda Mulia',
    },
    galleryImages: ['/bridgeu-avatar.png'],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase (PostgreSQL)', 'Framer Motion', 'jsPDF', 'Resend API'],
    description: 'Platform kolaborasi terpadu penghubung talenta universitas dengan tantangan riil industri melalui riset terapan, pencocokan kompetensi, milestone tracking terstruktur, dan generator portofolio PDF otomatis.',
    overview: 'BridgeU hadir untuk memecahkan kesenjangan antara dunia akademik dan kebutuhan industri riil. Platform ini menyediakan wadah terstruktur bagi institusi dan perusahaan mitra untuk mempublikasikan proyek studi kasus nyata, sementara mahasiswa dapat melamar, berkolaborasi secara terpandu, dan mengonversi hasil proyek menjadi portofolio terverifikasi.',
    problem: 'Mahasiswa kerap kesulitan memperoleh pengalaman proyek industri nyata yang terverifikasi, sementara mitra perusahaan memerlukan saluran terpercaya untuk menemukan talenta yang memiliki bukti kemampuan terukur.',
    solution: 'Membangun platform ekosistem multi-peran (Mahasiswa, Perusahaan Mitra, Admin Kampus) yang dilengkapi papan pelacakan milestone progress proyek, sistem lamaran terpusat, notifikasi transaksional via Resend, dan generator rekam jejak portofolio resmi PDF via jsPDF.',
    features: [
      {
        title: 'Ekosistem Kolaborasi Multi-Role',
        description: 'Perusahaan dapat mempublikasikan proyek riset/studi kasus nyata, dan mahasiswa dapat mengeksplorasi serta melamar kolaborasi sesuai minat dan keahlian.'
      },
      {
        title: 'Milestone Progress Tracker',
        description: 'Papan manajemen progres terstruktur untuk memastikan pengerjaan proyek deliverables berjalan tepat waktu bersama bimbingan mentor industri.'
      },
      {
        title: 'Export Portofolio PDF & Notifikasi Resend',
        description: 'Penerbitan dokumen rekam jejak portofolio dan resume resmi dalam format PDF dinamis via jsPDF serta notifikasi status lamaran otomatis melalui email.'
      }
    ],
    metrics: [
      { label: 'Multi-Role', value: 'Student & Industry' },
      { label: 'Tracking', value: 'Milestone-Based' },
      { label: 'Document', value: 'Auto-PDF Export' }
    ]
  },
  {
    id: 'gate',
    title: 'GATE',
    subtitle: 'Freelance Marketplace & Social Impact Ecosystem with GatePay',
    category: 'Marketplace & Social Impact',
    year: '2026',
    role: 'Full-stack Developer',
    team: 'Julius Marselinus',
    framework: 'Laravel 8 · Bootstrap 4',
    language: 'PHP & JavaScript',
    database: 'MySQL',
    liveUrl: 'https://github.com/juliusmarselinus/Gate',
    githubUrl: 'https://github.com/juliusmarselinus/Gate',
    previewImage: '/gate-preview.jpg',
    tags: ['Laravel 8', 'PHP', 'MySQL', 'Bootstrap 4', 'GatePay Engine', 'REST API', 'JavaScript'],
    description: 'Platform terpadu penghubung freelancer, pemberi kerja (employer), dan yayasan sosial dengan sistem dompet virtual GatePay untuk transparansi pembayaran proyek dan penyaluran donasi sosial.',
    overview: 'GATE (Your Gate to Work and Social Impact) menghubungkan dunia profesional kerja lepas dengan kontribusi sosial nyata. Platform ini memfasilitasi pemberi kerja (employer) dalam merekrut talenta freelancer terverifikasi, sekaligus mengintegrasikan sistem donasi otomatis ke berbagai yayasan sosial melalui modul dompet terintegrasi GatePay.',
    problem: 'Kerap terjadi kendala transparansi pembayaran dalam sistem kerja lepas konvensional serta minimnya saluran terintegrasi bagi profesional dan perusahaan untuk menyalurkan dampak sosial (donasi) secara langsung dari hasil pengerjaan proyek.',
    solution: 'Membangun platform multi-peran (Freelancer, Employer, Yayasan Sosial) berbasis Laravel dan MySQL yang didukung oleh sistem dompet digital GatePay untuk alur transaksi kontrak kerja yang aman (escrow), penarikan saldo, serta rekonsiliasi donasi sosial terpadu.',
    features: [
      {
        title: 'Multi-Role Hub (Freelancer, Klien & Yayasan)',
        description: 'Portal terdedikasi untuk freelancer melamar pekerjaan, employer mempublikasikan lowongan proyek, dan yayasan sosial mempublikasikan kampanye bantuan.'
      },
      {
        title: 'GatePay Wallet & Escrow Engine',
        description: 'Sistem dompet virtual untuk pencatatan transaksi kontrak kerja, penahanan dana aman, penarikan saldo freelancer, serta penyaluran donasi otomatis.'
      },
      {
        title: 'Project & Milestone Management',
        description: 'Alur pemrosesan proyek mulai dari peninjauan proposal pelamar, pemantauan progress pekerjaan, konfirmasi penyelesaian (mark completed), hingga sistem ulasan dan rating.'
      }
    ],
    metrics: [
      { label: 'Ecosystem', value: '3 Active Roles' },
      { label: 'Payment', value: 'GatePay Wallet' },
      { label: 'Impact', value: 'Social Donation' }
    ]
  },
  {
    id: 'deepfake-audio-detection',
    projectType: 'data',
    title: 'Deteksi Suara Deepfake (Audio-CAFormer)',
    subtitle: 'Hybrid ConvNeXt–Self-Attention Berbasis Log-Mel Spectrogram',
    category: 'Deep Learning & Audio AI',
    year: '2026',
    role: 'Deep Learning & Modeling Engineer',
    team: 'Julius Marselinus (IS794 Kelompok 3)',
    framework: 'TensorFlow / Keras · Streamlit',
    language: 'Python',
    database: 'Log-Mel Spectrogram (.npy) & ASVspoof 2021',
    liveUrl: 'https://is794-kelompok3-deepfake-audio-detections.streamlit.app/',
    previewImage: '/data-deepfake-preview.png',
    tags: ['Python', 'TensorFlow / Keras', 'ConvNeXt + Self-Attention', 'Log-Mel Spectrogram', 'ASVspoof 2021', 'Streamlit', 'Edge-TTS / Piper / Kokoro'],
    description: 'Pengembangan arsitektur hybrid 16×16 Audio-CAFormer (ConvNeXt + Self-Attention) berbasis Log-Mel Spectrogram untuk mendeteksi kloning suara AI (voice phishing) dengan evaluasi lintas generator & 9 codec audio.',
    overview: 'Proyek riset Deep Learning (IS794) yang dirancang untuk mencegah penipuan berbasis suara (voice phishing). Pipeline mencakup akuisisi dan penyetaraan kanal simetris antara suara manusia dan sintesis AI dari 3 engine TTS (Edge-TTS, Piper TTS, Kokoro-82M) serta ASVspoof 2021 DF (9 codec), diekstraksi menjadi Log-Mel Spectrogram (128×128×1) dengan CMVN per klip pada total 33.468 sampel.',
    problem: 'Model deteksi deepfake audio konvensional sering mengalami shortcut learning akibat perbedaan bitrate/codec rekaman serta gagal melakukan generalisasi terhadap generator TTS baru (unseen generators) dan degradasi kualitas saluran telepon.',
    solution: 'Membangun 4 arsitektur eksperimen ablasi apple-to-apple (Baseline CNN, Pure ConvNeXt, Pure Self-Attention/AST, dan Hybrid CAFormer) dengan pelatihan 3-seed (42, 102, 202) pada GPU T4, kalibrasi probabilitas Temperature Scaling (T=0.7522), serta ekspor 3-seed logit ensemble ke aplikasi web Streamlit.',
    features: [
      {
        title: 'Arsitektur Hybrid 16×16 Audio-CAFormer',
        description: 'Menggabungkan ekstraksi fitur lokal ConvNeXt dengan pemodelan konteks global Self-Attention pada input Log-Mel Spectrogram (128×128×1), mencapai Val AUC 0.9902 pada checkpoint terbaik.'
      },
      {
        title: 'Dataset Simetris Anti-Shortcut & 3 Engine TTS',
        description: 'Memasangkan rekaman manusia dan AI secara 1:1 pada kondisi bersih maupun kotor dari Microsoft Edge-TTS (40%), Piper TTS (30%), dan Kokoro-82M (30%) dengan penyetaraan codec.'
      },
      {
        title: 'Evaluasi 2 Lapis & 3-Seed Logit Ensemble',
        description: 'Diuji pada Lapis 1 (In-Domain Seen) dan Lapis 2 (External Unseen seperti Common Voice & Google FLEURS) dengan kalibrasi probabilitas dan paket inferensi Streamlit.'
      }
    ],
    metrics: [
      { label: 'Best Val AUC', value: '0.9902' },
      { label: 'Dataset Shape', value: '33,468 Klip' },
      { label: 'Ensemble', value: '3-Seed + Cal' }
    ]
  },
  {
    id: 'bitcoin-price-prediction',
    projectType: 'data',
    title: 'Prediksi Harga Bitcoin (LSTM vs GRU)',
    subtitle: 'Pemodelan Time-Series Per Jam & Exploratory Data Analysis',
    category: 'Deep Learning & Time-Series',
    year: '2026',
    role: 'Data & Deep Learning Engineer',
    team: 'Julius Marselinus (Group 8)',
    framework: 'TensorFlow / Keras · Scikit-Learn',
    language: 'Python',
    database: 'BTC-Hourly.csv (33,259 Jam Data)',
    previewImage: '/data-bitcoin-preview.png',
    tags: ['Python', 'TensorFlow / Keras', 'LSTM', 'GRU', 'Pandas', 'Seaborn / Matplotlib', 'MinMaxScaler'],
    description: 'Analisis eksplorasi data pasar kripto (33.259 baris data per jam BTC/USD periode 2018–2022) dan komparasi kinerja arsitektur deep learning LSTM vs GRU menggunakan sliding window 24 jam.',
    overview: 'Studi komparasi pemodelan time-series untuk memprediksi harga penutupan (close) Bitcoin menggunakan dataset historis per jam BTC-Hourly.csv dari Mei 2018 hingga Maret 2022 (33.259 jam tanpa gap timestamp). Meliputi pembersihan format numerik, EDA multi-dimensi (OHLC, Moving Average, Volatilitas, Pola Intraday, Heatmap Korelasi, Deteksi IQR), serta pelatihan model LSTM dan GRU.',
    problem: 'Data harga aset kripto memiliki volatilitas tinggi, format angka volume yang tidak seragam, serta ketergantungan sekuensial jangka panjang yang sulit ditangkap oleh model regresi linear biasa.',
    solution: 'Membangun pipeline preparasi data terstruktur (konversi datetime, normalisasi MinMaxScaler [0,1], dan pembentukan sequence window 24 jam menjadi 33.235 sampel 6 fitur), lalu melatih dan membandingkan arsitektur LSTM dan GRU (dengan BatchNormalization & L2 regularizer anti-overfitting).',
    features: [
      {
        title: 'Data Cleaning & Exploratory Data Analysis',
        description: 'Validasi kontinuitas 33.259 timestamp tanpa celah, analisis tren Moving Average, volatilitas daily return, pola harga intraday per jam, dan analisis outlier IQR.'
      },
      {
        title: 'Sequence Modeling LSTM & GRU (24-Hour Window)',
        description: 'Transformasi data multivariat (open, high, low, close, Volume BTC, Volume USD) ke tensor sekuensial (33235, 24, 6) dengan pelatihan 50 epoch.'
      },
      {
        title: 'Evaluasi Komparatif (MAE, RMSE & MAPE)',
        description: 'GRU menghasilkan MAPE lebih rendah sebesar 2.2864% (MAE $1,192.68) dengan waktu training jauh lebih cepat (711.50s), dibandingkan LSTM (MAPE 2.7456%, RMSE $1,484.87).'
      }
    ],
    metrics: [
      { label: 'GRU MAPE', value: '2.2864%' },
      { label: 'LSTM RMSE', value: '$1,484.87' },
      { label: 'Time-Series', value: '33,259 Jam' }
    ]
  },
  {
    id: 'customer-churn-modeling',
    projectType: 'data',
    title: 'Analisis & Prediksi Customer Churn',
    subtitle: 'Data Preparation, Visualisasi EDA & Komparasi Klasifikasi ML',
    category: 'Data Science & Machine Learning',
    year: '2026',
    role: 'Data Analyst & ML Engineer',
    team: 'Julius Marselinus',
    framework: 'Scikit-Learn · Pandas · Seaborn',
    language: 'Python',
    database: 'Customer Churn Dataset (CSV)',
    previewImage: '/data-churn-preview.png',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'Matplotlib', 'Seaborn', 'Decision Tree', 'KNN & Naive Bayes'],
    description: 'Pipeline data science end-to-end untuk menganalisis faktor penyebab customer churn melalui 5 jenis visualisasi statistik serta membandingkan dan melakukan hyperparameter tuning model KNN, Naive Bayes, dan Decision Tree.',
    overview: 'Proyek analisis dan pemodelan Machine Learning (IS388) untuk memprediksi potensi pelanggan berhenti berlangganan (churn). Alur kerja mencakup pembersihan missing values, penanganan outlier, binning, encoding, normalisasi MinMaxScaler, grouping, visualisasi EDA tematik, hingga evaluasi dan tuning 3 algoritma klasifikasi.',
    problem: 'Perusahaan layanan berlangganan memerlukan identifikasi dini pelanggan yang berisiko churn berdasarkan profil demografi, durasi kontrak, frekuensi penggunaan, jumlah panggilan support, dan keterlambatan pembayaran.',
    solution: 'Merancang alur preprocessing terstandar dan mengeksplorasi korelasi antar fitur menggunakan Histogram, Bar Chart, Box Plot, Scatter Plot, dan Line Chart sebelum melatih serta menyetel hyperparameter pada KNN, Gaussian Naive Bayes, dan Decision Tree.',
    features: [
      {
        title: 'Pipeline Data Preparation Lengkap',
        description: 'Menangani missing values, deteksi dan penanganan outlier, binning fitur numerik, label encoding, normalisasi fitur, dan agregasi data pelanggan.'
      },
      {
        title: '5 Visualisasi EDA & Analisis Korelasi',
        description: 'Memetakan distribusi umur (Histogram), churn per kontrak (Bar), sebaran pengeluaran (Box Plot), hubungan tenure vs total spend (Scatter), dan tren penggunaan (Line Chart).'
      },
      {
        title: 'Komparasi & Tuning 3 Model Klasifikasi',
        description: 'Membandingkan akurasi, precision, recall, dan F1-score: KNN (89.26% pada k=5), Naive Bayes (90.87%), dan Decision Tree (99.97%, meningkat menjadi 99.98% setelah tuning).'
      }
    ],
    metrics: [
      { label: 'Best Accuracy', value: '99.98%' },
      { label: 'Models Tested', value: 'KNN / NB / DT' },
      { label: 'EDA Charts', value: '5+ Visuals' }
    ]
  }
]

// =========================================================================
// INFORMASI PROFIL & KONTAK - JULIUS MARSELINUS
// =========================================================================
export const SITE_INFO = {
  name: 'Julius Marselinus',
  title: 'Software & Data Enthusiast',
  badge: 'Julius Marselinus · Tech & Software Portfolio',
  role: 'Software Development & Data Explorer',
  bio: 'Fokus pada pengembangan aplikasi perangkat lunak yang fungsional, visualisasi data, serta eksplorasi machine learning, deep learning, dan pemodelan data terstruktur.',
  email: 'juliusmarselinus@gmail.com',
  github: 'https://github.com/juliusmarselinus',
  linkedin: 'https://linkedin.com/in/juliusmarselinus',
  institution: 'Universitas Multimedia Nusantara',
  major: 'Sistem Informasi',
}
