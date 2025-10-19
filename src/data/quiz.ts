import { Level } from './levels';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizData {
  [levelId: number]: QuizQuestion[];
}

export const quizData: QuizData = {
  1: [
    {
      question: "Apa nilai utama yang diajarkan dalam misi 'Membangun Kerukunan'?",
      options: ["Bekerja keras tanpa henti", "Toleransi dan menghormati keyakinan lain", "Mencari keuntungan pribadi", "Memaksakan kehendak pada orang lain"],
      correctAnswerIndex: 1,
      explanation: "Misi ini mengajarkan pentingnya toleransi dan kerja sama antar umat beragama untuk menciptakan kerukunan, sesuai dengan Sila Pertama, Ketuhanan Yang Maha Esa."
    },
    {
      question: "Sikap yang sesuai dengan Sila Pertama Pancasila adalah...",
      options: ["Tidak peduli dengan ibadah orang lain", "Mengganggu orang yang sedang beribadah", "Menghormati teman yang berbeda agama", "Hanya berteman dengan yang seagama"],
      correctAnswerIndex: 2,
      explanation: "Menghormati teman yang berbeda agama adalah cerminan dari sikap toleransi yang terkandung dalam Sila Ketuhanan Yang Maha Esa."
    },
  ],
  2: [
    {
      question: "Saat menolong korban bencana, sikap apa yang paling sesuai dengan Sila Kedua?",
      options: ["Memilih-milih siapa yang ditolong", "Meminta imbalan setelah menolong", "Memperlakukan semua orang dengan adil dan empati", "Menyalahkan korban atas bencana yang terjadi"],
      correctAnswerIndex: 2,
      explanation: "Sila Kedua, Kemanusiaan yang Adil dan Beradab, menekankan pentingnya memperlakukan sesama manusia dengan martabat, empati, dan tanpa diskriminasi."
    },
     {
      question: "Manakah tindakan berikut yang mencerminkan 'Kemanusiaan yang Adil dan Beradab'?",
      options: ["Mengejek teman yang jatuh dari sepeda", "Membantu seorang nenek menyeberang jalan", "Mencontek saat ujian", "Merusak fasilitas umum"],
      correctAnswerIndex: 1,
      explanation: "Membantu sesama yang membutuhkan adalah wujud nyata dari nilai kemanusiaan yang adil dan beradab."
    },
  ],
  3: [
    {
      question: "Mengapa penting untuk mengumpulkan artefak dari berbagai suku di 'Festival Bhinneka'?",
      options: ["Untuk dijual kembali", "Untuk menunjukkan suku mana yang paling hebat", "Sebagai simbol bahwa perbedaan budaya dapat bersatu", "Agar festival terlihat ramai"],
      correctAnswerIndex: 2,
      explanation: "Menyatukan berbagai artefak budaya melambangkan persatuan dalam keberagaman (Bhinneka Tunggal Ika), yang merupakan inti dari Sila Ketiga, Persatuan Indonesia."
    },
    {
      question: "Slogan 'Bhinneka Tunggal Ika' memiliki arti...",
      options: ["Berbeda-beda tetapi tetap satu jua", "Bersatu kita teguh, bercerai kita runtuh", "Rajin pangkal pandai", "Siapa cepat dia dapat"],
      correctAnswerIndex: 0,
      explanation: "'Bhinneka Tunggal Ika' adalah semboyan bangsa Indonesia yang berarti 'Berbeda-beda tetapi tetap satu jua', mencerminkan semangat Persatuan Indonesia."
    },
  ],
  4: [
    {
      question: "Dalam 'Musyawarah Desa', apa cara terbaik untuk menyelesaikan perbedaan pendapat?",
      options: ["Mengikuti suara mayoritas tanpa diskusi", "Kepala Desa memutuskan sendiri", "Berdebat sampai ada yang mengalah", "Mendengarkan semua pendapat dan mencari kesepakatan bersama (mufakat)"],
      correctAnswerIndex: 3,
      explanation: "Sila Keempat mengutamakan musyawarah untuk mufakat, di mana keputusan diambil berdasarkan kebijaksanaan dan kesepakatan bersama, bukan paksaan."
    },
    {
      question: "Jika kamu menjadi ketua kelas, apa yang akan kamu lakukan saat ada masalah di kelas?",
      options: ["Menghukum semua siswa", "Memutuskan sendiri solusinya", "Mengajak teman-teman berdiskusi untuk mencari solusi", "Melaporkan ke guru tanpa mencari tahu"],
      correctAnswerIndex: 2,
      explanation: "Mengajak diskusi (musyawarah) adalah cerminan dari Sila Keempat, yaitu Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan."
    },
  ],
  5: [
    {
      question: "Apa tujuan utama dari misi 'Lumbung Keadilan'?",
      options: ["Menyimpan hasil panen sebanyak-banyaknya", "Membagikan hasil panen secara adil ke seluruh warga", "Menjual hasil panen ke kota", "Memberikan panen hanya kepada warga yang kaya"],
      correctAnswerIndex: 1,
      explanation: "Membagikan sumber daya secara adil dan merata kepada seluruh rakyat adalah inti dari Sila Kelima, Keadilan Sosial bagi Seluruh Rakyat Indonesia."
    },
    {
      question: "Contoh sikap yang sesuai dengan Keadilan Sosial adalah...",
      options: ["Mengambil hak orang lain", "Menghormati hak dan kewajiban diri sendiri dan orang lain", "Hanya memikirkan diri sendiri", "Bekerja seenaknya"],
      correctAnswerIndex: 1,
      explanation: "Keadilan sosial tercapai ketika ada keseimbangan antara hak dan kewajiban, serta saling menghormati hak orang lain."
    },
  ],
};
