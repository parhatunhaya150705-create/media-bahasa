export type PptImageSlotId =
  | 'cover_murid_kucing'
  | 'kucing_sapaan'
  | 'kucing_apersepsi'
  | 'kucing_teks_deskripsi'
  | 'kucing_bagian_tubuh'
  | 'kucing_warna_putih'
  | 'kucing_warna_hitam'
  | 'kucing_warna_abu'
  | 'kucing_warna_belang'
  | 'kucing_miko_putih'
  | 'kucing_mendeskripsikan'
  | 'kucing_kesimpulan'
  | 'refleksi_murid'
  | 'penutup_murid_kucing';

export type PageBackgroundVariant =
  | 'playground'
  | 'classroom'
  | 'storybook'
  | 'gallery'
  | 'game'
  | 'stage'
  | 'reflection';

export interface PptImageSlotMeta {
  id: PptImageSlotId;
  label: string;
  slideHint: string;
  description: string;
  defaultImagePath?: string;
  spotlightCrop?: {
    imagePath: string;
    leftPercent: number;
    topPercent: number;
    widthPercent: number;
  };
}

export const GENERATED_ASSETS = {
  coverMuridKucing: '/src/assets/images/cover_murid_kucing_1796267978915.jpg',
  kucingSapaanDuduk: '/src/assets/images/kucing_sapaan_duduk_1796267977422.jpg',
  kucingUtuhAnatomi: '/src/assets/images/kucing_utuh_anatomi_1796267977286.jpg',
  kucingMikoBola: '/src/assets/images/kucing_miko_bola_1796267978976.jpg',
  galeriEmpatKucing: '/src/assets/images/galeri_empat_kucing_1796267978431.jpg',
  penutupMuridBahagia: '/src/assets/images/penutup_murid_bahagia_1796267980436.jpg',
} as const;

export const PPT_IMAGE_SLOTS: PptImageSlotMeta[] = [
  {
    id: 'cover_murid_kucing',
    label: 'Cover: Murid Mengamati Kucing',
    slideHint: 'Pembuka & Halaman 1',
    description: 'Ilustrasi murid SD berseragam mengamati kucing di taman sekolah.',
    defaultImagePath: GENERATED_ASSETS.coverMuridKucing,
  },
  {
    id: 'kucing_sapaan',
    label: 'Sapaan: Kucing Duduk Menyapa',
    slideHint: 'Halaman 2',
    description: 'Ilustrasi seekor kucing lucu yang sedang duduk menyapa murid.',
    defaultImagePath: GENERATED_ASSETS.kucingSapaanDuduk,
  },
  {
    id: 'kucing_apersepsi',
    label: 'Apersepsi: Gambar Kucing Utuh',
    slideHint: 'Halaman 3',
    description: 'Gambar kucing utuh dengan bentuk tubuh terlihat jelas.',
    defaultImagePath: GENERATED_ASSETS.kucingUtuhAnatomi,
  },
  {
    id: 'kucing_teks_deskripsi',
    label: 'Teks Deskripsi: Kucing Contoh',
    slideHint: 'Halaman 5',
    description: 'Ilustrasi kucing sebagai contoh objek yang dideskripsikan.',
    spotlightCrop: {
      imagePath: GENERATED_ASSETS.galeriEmpatKucing,
      leftPercent: 0,
      topPercent: -33,
      widthPercent: 275,
    },
  },
  {
    id: 'kucing_bagian_tubuh',
    label: 'Mengamati Kucing: Bagian Tubuh',
    slideHint: 'Halaman 6',
    description: 'Gambar kucing utuh dengan kepala, mata, telinga, hidung, kaki, dan ekor.',
    defaultImagePath: GENERATED_ASSETS.kucingUtuhAnatomi,
  },
  {
    id: 'kucing_warna_putih',
    label: 'Warna Kucing: Putih',
    slideHint: 'Halaman 8',
    description: 'Ilustrasi kucing berwarna putih.',
    spotlightCrop: {
      imagePath: GENERATED_ASSETS.galeriEmpatKucing,
      leftPercent: 0,
      topPercent: -33,
      widthPercent: 275,
    },
  },
  {
    id: 'kucing_warna_hitam',
    label: 'Warna Kucing: Hitam',
    slideHint: 'Halaman 8',
    description: 'Ilustrasi kucing berwarna hitam.',
    spotlightCrop: {
      imagePath: GENERATED_ASSETS.galeriEmpatKucing,
      leftPercent: -59,
      topPercent: -33,
      widthPercent: 275,
    },
  },
  {
    id: 'kucing_warna_abu',
    label: 'Warna Kucing: Abu-abu',
    slideHint: 'Halaman 8',
    description: 'Ilustrasi kucing berwarna abu-abu.',
    spotlightCrop: {
      imagePath: GENERATED_ASSETS.galeriEmpatKucing,
      leftPercent: -118,
      topPercent: -33,
      widthPercent: 275,
    },
  },
  {
    id: 'kucing_warna_belang',
    label: 'Warna Kucing: Belang',
    slideHint: 'Halaman 8',
    description: 'Ilustrasi kucing berwarna belang.',
    spotlightCrop: {
      imagePath: GENERATED_ASSETS.galeriEmpatKucing,
      leftPercent: -175,
      topPercent: -33,
      widthPercent: 275,
    },
  },
  {
    id: 'kucing_miko_putih',
    label: 'Cerita Miko: Kucing Putih Bermain Bola',
    slideHint: 'Halaman 9 & 10',
    description: 'Ilustrasi kucing putih bernama Miko yang sedang bermain bola.',
    defaultImagePath: GENERATED_ASSETS.kucingMikoBola,
  },
  {
    id: 'kucing_mendeskripsikan',
    label: 'Ayo Mendeskripsikan: Kucing Utuh',
    slideHint: 'Halaman 12',
    description: 'Gambar kucing utuh dengan ciri fisik jelas untuk diamati murid.',
    defaultImagePath: GENERATED_ASSETS.kucingUtuhAnatomi,
  },
  {
    id: 'kucing_kesimpulan',
    label: 'Kesimpulan: Galeri Kucing',
    slideHint: 'Halaman 13',
    description: 'Ilustrasi kucing yang mendukung rangkuman materi.',
    defaultImagePath: GENERATED_ASSETS.galeriEmpatKucing,
  },
  {
    id: 'refleksi_murid',
    label: 'Refleksi: Murid Berpikir',
    slideHint: 'Halaman 14',
    description: 'Ilustrasi murid SD yang sedang berpikir dan menyampaikan pendapat.',
  },
  {
    id: 'penutup_murid_kucing',
    label: 'Penutup: Murid dan Kucing Bahagia',
    slideHint: 'Halaman 15',
    description: 'Ilustrasi beberapa murid SD bersama kucing dengan ekspresi bahagia.',
    defaultImagePath: GENERATED_ASSETS.penutupMuridBahagia,
  },
];

export interface SlideInfo {
  number: number;
  title: string;
  shortTitle: string;
  sectionLabel: string;
  bgVariant: PageBackgroundVariant;
}

export const SLIDES: SlideInfo[] = [
  { number: 1, title: 'Mengenal Ciri-Ciri Kucing Peliharaanku', shortTitle: 'Cover', sectionLabel: 'Pembukaan', bgVariant: 'playground' },
  { number: 2, title: 'Sapaan dan Pengantar', shortTitle: 'Sapaan', sectionLabel: 'Pendahuluan', bgVariant: 'classroom' },
  { number: 3, title: 'Apersepsi', shortTitle: 'Apersepsi', sectionLabel: 'Pendahuluan', bgVariant: 'classroom' },
  { number: 4, title: 'Tujuan Pembelajaran', shortTitle: 'Tujuan', sectionLabel: 'Tujuan', bgVariant: 'classroom' },
  { number: 5, title: 'Mengenal Teks Deskripsi', shortTitle: 'Teks Deskripsi', sectionLabel: 'Materi Inti', bgVariant: 'storybook' },
  { number: 6, title: 'Mengamati Kucing', shortTitle: 'Bagian Tubuh', sectionLabel: 'Eksplorasi', bgVariant: 'gallery' },
  { number: 7, title: 'Mengenal Ciri-Ciri Kucing', shortTitle: 'Ciri-Ciri', sectionLabel: 'Materi Inti', bgVariant: 'gallery' },
  { number: 8, title: 'Warna dan Bentuk Kucing', shortTitle: 'Warna Kucing', sectionLabel: 'Eksplorasi', bgVariant: 'gallery' },
  { number: 9, title: 'Membaca Deskripsi Sederhana', shortTitle: 'Membaca Cerita', sectionLabel: 'Literasi', bgVariant: 'storybook' },
  { number: 10, title: 'Memahami Bacaan', shortTitle: 'Memahami Bacaan', sectionLabel: 'Pemahaman', bgVariant: 'storybook' },
  { number: 11, title: 'Ayo Menjawab!', shortTitle: 'Kuis Interaktif', sectionLabel: 'Latihan', bgVariant: 'game' },
  { number: 12, title: 'Ayo Mendeskripsikan!', shortTitle: 'Mendeskripsikan', sectionLabel: 'Praktik', bgVariant: 'stage' },
  { number: 13, title: 'Kesimpulan', shortTitle: 'Kesimpulan', sectionLabel: 'Rangkuman', bgVariant: 'reflection' },
  { number: 14, title: 'Refleksi', shortTitle: 'Refleksi', sectionLabel: 'Refleksi', bgVariant: 'reflection' },
  { number: 15, title: 'Penutup', shortTitle: 'Penutup', sectionLabel: 'Penutup', bgVariant: 'playground' },
];

export interface MainMenuItem {
  id: number;
  label: string;
  subtitle: string;
  slideNumber: number;
  secondarySlideNumber?: number;
  secondaryLabel?: string;
  iconName:
    | 'Home'
    | 'Smile'
    | 'Target'
    | 'BookOpen'
    | 'Search'
    | 'ListChecks'
    | 'Palette'
    | 'BookText'
    | 'MessageCircleQuestion'
    | 'CheckSquare'
    | 'Mic'
    | 'Award'
    | 'HeartHandshake'
    | 'Sparkles';
  accentBg: string;
}

export const MAIN_MENU_ITEMS: MainMenuItem[] = [
  {
    id: 1,
    label: 'Beranda',
    subtitle: 'Halaman sampul pembelajaran',
    slideNumber: 1,
    iconName: 'Home',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 2,
    label: 'Sapaan dan Apersepsi',
    subtitle: 'Menyapa murid dan pertanyaan pemantik',
    slideNumber: 2,
    secondarySlideNumber: 3,
    secondaryLabel: 'Buka Apersepsi (Hal. 3)',
    iconName: 'Smile',
    accentBg: 'bg-[#E1F3FF]',
  },
  {
    id: 3,
    label: 'Tujuan Pembelajaran',
    subtitle: 'Target belajar hari ini',
    slideNumber: 4,
    iconName: 'Target',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 4,
    label: 'Mengenal Teks Deskripsi',
    subtitle: 'Pengertian dan contoh singkat',
    slideNumber: 5,
    iconName: 'BookOpen',
    accentBg: 'bg-[#E1F3FF]',
  },
  {
    id: 5,
    label: 'Mengamati Kucing',
    subtitle: 'Mengenal bagian tubuh kucing',
    slideNumber: 6,
    iconName: 'Search',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 6,
    label: 'Ciri-Ciri Kucing',
    subtitle: 'Lima ciri utama kucing',
    slideNumber: 7,
    iconName: 'ListChecks',
    accentBg: 'bg-[#E1F3FF]',
  },
  {
    id: 7,
    label: 'Warna dan Bentuk Kucing',
    subtitle: 'Putih, hitam, abu-abu, dan belang',
    slideNumber: 8,
    iconName: 'Palette',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 8,
    label: 'Membaca Cerita',
    subtitle: 'Kisah Miko si kucing putih',
    slideNumber: 9,
    iconName: 'BookText',
    accentBg: 'bg-[#E1F3FF]',
  },
  {
    id: 9,
    label: 'Memahami Bacaan',
    subtitle: 'Tanya jawab isi cerita Miko',
    slideNumber: 10,
    iconName: 'MessageCircleQuestion',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 10,
    label: 'Ayo Menjawab',
    subtitle: 'Kuis interaktif berhadiah skor',
    slideNumber: 11,
    iconName: 'CheckSquare',
    accentBg: 'bg-[#E1F3FF]',
  },
  {
    id: 11,
    label: 'Ayo Mendeskripsikan',
    subtitle: 'Panggung bercerita kalimat sederhana',
    slideNumber: 12,
    iconName: 'Mic',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 12,
    label: 'Kesimpulan',
    subtitle: 'Rangkuman ciri-ciri kucing',
    slideNumber: 13,
    iconName: 'Award',
    accentBg: 'bg-[#E1F3FF]',
  },
  {
    id: 13,
    label: 'Refleksi',
    subtitle: 'Perasaan dan pemahaman murid',
    slideNumber: 14,
    iconName: 'HeartHandshake',
    accentBg: 'bg-[#FFF3DF]',
  },
  {
    id: 14,
    label: 'Penutup',
    subtitle: 'Pesan semangat penutup',
    slideNumber: 15,
    iconName: 'Sparkles',
    accentBg: 'bg-[#E1F3FF]',
  },
];

export const GREETING_TEXT =
  'Halo, anak-anak! Hari ini kita akan belajar mengenal salah satu hewan yang sering kita jumpai. Kalian tahu hewan apa?';

export const APERSEPSI_QUESTIONS = [
  'Apakah kalian pernah melihat kucing?',
  'Apa warna kucing yang pernah kalian lihat?',
  'Bagaimana bentuk tubuh kucing?',
];

export const LEARNING_OBJECTIVE_TEXT =
  'Hari ini kita akan belajar mengamati gambar kucing, mengenali ciri-cirinya, dan menceritakan kucing menggunakan kalimat sederhana.';

export const DESCRIPTIVE_TEXT_DEFINITION =
  'Teks deskripsi adalah teks yang menceritakan ciri-ciri suatu benda, hewan, atau tempat sehingga orang lain dapat membayangkannya.';

export const DESCRIPTIVE_TEXT_EXAMPLE_LINES = [
  'Ini kucing peliharaanku.',
  'Tubuhnya ditutupi bulu yang halus.',
  'Kucingku memiliki dua telinga, dua mata, empat kaki, dan ekor.',
];

export interface BodyPartItem {
  id: string;
  name: string;
  description: string;
  defaultX: number;
  defaultY: number;
}

// Calibrated directly to kucing_utuh_anatomi_1796267977286.jpg
export const CAT_BODY_PARTS: BodyPartItem[] = [
  {
    id: 'kepala',
    name: 'Kepala',
    description: 'Bagian atas tubuh kucing tempat mata, telinga, dan hidung berada.',
    defaultX: 65,
    defaultY: 22,
  },
  {
    id: 'telinga',
    name: 'Telinga',
    description: 'Kucing memiliki dua telinga yang runcing untuk mendengar suara.',
    defaultX: 63,
    defaultY: 11,
  },
  {
    id: 'mata',
    name: 'Mata',
    description: 'Kucing memiliki dua mata yang jernih untuk melihat sekitar.',
    defaultX: 72,
    defaultY: 29,
  },
  {
    id: 'hidung',
    name: 'Hidung',
    description: 'Hidung kecil kucing digunakan untuk mencium bau.',
    defaultX: 79,
    defaultY: 36,
  },
  {
    id: 'kaki',
    name: 'Kaki',
    description: 'Kucing memiliki empat kaki yang digunakan untuk berjalan dan melompat.',
    defaultX: 57,
    defaultY: 79,
  },
  {
    id: 'ekor',
    name: 'Ekor',
    description: 'Kucing memiliki ekor di bagian belakang tubuh untuk menjaga keseimbangan.',
    defaultX: 16,
    defaultY: 66,
  },
];

export const CAT_TRAITS = [
  'Kucing memiliki empat kaki.',
  'Tubuh kucing ditutupi bulu.',
  'Kucing memiliki dua telinga.',
  'Kucing memiliki dua mata.',
  'Kucing memiliki ekor.',
];

export interface CatColorObservation {
  id: string;
  name: string;
  slotId: PptImageSlotId;
  observationPrompt: string;
  swatchHex: string;
  swatchBorder: string;
}

export const CAT_COLORS: CatColorObservation[] = [
  {
    id: 'putih',
    name: 'Putih',
    slotId: 'kucing_warna_putih',
    observationPrompt: 'Amati warna bulu putih dan ciri fisik kucing pada gambar ini.',
    swatchHex: '#FFFFFF',
    swatchBorder: '#CBD5E1',
  },
  {
    id: 'hitam',
    name: 'Hitam',
    slotId: 'kucing_warna_hitam',
    observationPrompt: 'Amati warna bulu hitam dan ciri fisik kucing pada gambar ini.',
    swatchHex: '#2B2523',
    swatchBorder: '#1A1615',
  },
  {
    id: 'abu-abu',
    name: 'Abu-abu',
    slotId: 'kucing_warna_abu',
    observationPrompt: 'Amati warna bulu abu-abu dan ciri fisik kucing pada gambar ini.',
    swatchHex: '#9CA3AF',
    swatchBorder: '#6B7280',
  },
  {
    id: 'belang',
    name: 'Belang',
    slotId: 'kucing_warna_belang',
    observationPrompt: 'Amati pola warna belang dan ciri fisik kucing pada gambar ini.',
    swatchHex: '#FFB66D',
    swatchBorder: '#D97724',
  },
];

export const MIKO_STORY_SENTENCES = [
  'Ini kucingku.',
  'Namanya Miko.',
  'Bulunya berwarna putih.',
  'Miko memiliki empat kaki dan ekor panjang.',
  'Miko suka bermain bola.',
];

export const MIKO_STORY_FULL = MIKO_STORY_SENTENCES.join(' ');

export interface ReadingQuestion {
  id: number;
  question: string;
  sampleAnswer: string;
}

export const READING_COMPREHENSION_QUESTIONS: ReadingQuestion[] = [
  {
    id: 1,
    question: 'Siapa nama kucing tersebut?',
    sampleAnswer: 'Miko.',
  },
  {
    id: 2,
    question: 'Apa warna bulu Miko?',
    sampleAnswer: 'Putih.',
  },
  {
    id: 3,
    question: 'Berapa jumlah kaki Miko?',
    sampleAnswer: 'Empat kaki.',
  },
  {
    id: 4,
    question: 'Apa yang disukai Miko?',
    sampleAnswer: 'Bermain bola.',
  },
];

export interface QuizOption {
  id: string;
  label: string;
  visualType:
    | 'kaki'
    | 'telinga'
    | 'ekor'
    | 'hidung'
    | 'bulu'
    | 'sisik'
    | 'cangkang'
    | 'daun'
    | 'empat'
    | 'dua'
    | 'enam'
    | 'delapan';
}

export interface QuizQuestion {
  id: number;
  question: string;
  correctOptionId: string;
  explanation: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Bagian tubuh yang digunakan kucing untuk berjalan adalah ...',
    correctOptionId: 'kaki',
    explanation: 'Benar! Kucing menggunakan kakinya untuk berjalan dan melompat.',
    options: [
      { id: 'kaki', label: 'Kaki', visualType: 'kaki' },
      { id: 'telinga', label: 'Telinga', visualType: 'telinga' },
      { id: 'ekor', label: 'Ekor', visualType: 'ekor' },
      { id: 'hidung', label: 'Hidung', visualType: 'hidung' },
    ],
  },
  {
    id: 2,
    question: 'Tubuh kucing ditutupi oleh ...',
    correctOptionId: 'bulu',
    explanation: 'Tepat sekali! Tubuh kucing ditutupi oleh bulu yang lembut.',
    options: [
      { id: 'bulu', label: 'Bulu', visualType: 'bulu' },
      { id: 'sisik', label: 'Sisik', visualType: 'sisik' },
      { id: 'cangkang', label: 'Cangkang', visualType: 'cangkang' },
      { id: 'daun', label: 'Daun', visualType: 'daun' },
    ],
  },
  {
    id: 3,
    question: 'Kucing memiliki ... kaki.',
    correctOptionId: 'empat',
    explanation: 'Hebat! Kucing memiliki empat kaki.',
    options: [
      { id: 'dua', label: 'Dua', visualType: 'dua' },
      { id: 'empat', label: 'Empat', visualType: 'empat' },
      { id: 'enam', label: 'Enam', visualType: 'enam' },
      { id: 'delapan', label: 'Delapan', visualType: 'delapan' },
    ],
  },
];

export interface DescriptionPattern {
  id: string;
  prefix: string;
  placeholder: string;
}

export const DESCRIPTION_PATTERNS: DescriptionPattern[] = [
  { id: 'p1', prefix: 'Ini adalah ...', placeholder: 'contoh: kucing peliharaanku' },
  { id: 'p2', prefix: 'Warna bulunya ...', placeholder: 'contoh: putih dan lembut' },
  { id: 'p3', prefix: 'Kucing memiliki ...', placeholder: 'contoh: empat kaki, dua telinga, dan ekor' },
  { id: 'p4', prefix: 'Kucing suka ...', placeholder: 'contoh: bermain bola' },
];

export const CONCLUSION_POINTS = [
  'Kucing memiliki empat kaki.',
  'Tubuh kucing ditutupi bulu.',
  'Kucing memiliki mata, telinga, hidung, dan ekor.',
  'Setiap kucing dapat memiliki warna dan ciri yang berbeda.',
];

export const REFLECTION_QUESTIONS = [
  'Apa yang sudah kalian pelajari hari ini?',
  'Ciri-ciri kucing apa saja yang kalian ketahui?',
  'Apakah kalian senang belajar mengenal ciri-ciri kucing?',
];

export const CLOSING_TEXT =
  'Hebat! Hari ini kalian sudah belajar mengenal dan mendeskripsikan ciri-ciri kucing. Teruslah belajar dan mengamati lingkungan sekitar!';
