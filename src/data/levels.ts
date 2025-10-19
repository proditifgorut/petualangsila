import { Star, Link as LinkIcon, Trees, Shield, Wheat, LucideIcon } from 'lucide-react';

export interface Level {
  id: number;
  sila: string;
  title: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  color: string;
  position: { top: string; left: string };
  npc: string;
  reward: string;
}

export const levelsData: Level[] = [
  {
    id: 1,
    sila: 'Ketuhanan Yang Maha Esa',
    title: 'Membangun Kerukunan',
    description: 'Misi membantu warga membangun tempat ibadah bersama.',
    longDescription: 'Di Desa Suka Damai, warga dari berbagai keyakinan ingin membangun fasilitas umum bersama. Bantulah Pak RT untuk menengahi musyawarah dan memastikan semua suara didengar agar kerukunan tetap terjaga.',
    icon: Star,
    color: 'text-yellow-400',
    position: { top: '45%', left: '20%' }, // Sumatra
    npc: 'Pak RT Bijaksana',
    reward: 'Bintang Ketuhanan',
  },
  {
    id: 2,
    sila: 'Kemanusiaan yang Adil dan Beradab',
    title: 'Operasi Bantuan Bencana',
    description: 'Menyelamatkan penduduk desa yang terkena bencana alam.',
    longDescription: 'Sebuah desa di lereng gunung baru saja terkena longsor. Kamu harus menolong korban, membagikan bantuan, dan memastikan semua warga diperlakukan dengan adil dan penuh empati.',
    icon: LinkIcon,
    color: 'text-gray-500',
    position: { top: '65%', left: '48%' }, // Jawa
    npc: 'Ibu Relawan Tangguh',
    reward: 'Lencana Kemanusiaan',
  },
  {
    id: 3,
    sila: 'Persatuan Indonesia',
    title: 'Festival Bhinneka',
    description: 'Mengumpulkan potongan bendera dari berbagai suku.',
    longDescription: 'Untuk mempersatukan festival budaya, kamu harus berkeliling Nusantara (miniatur) untuk mengumpulkan artefak dari berbagai suku dan menyatukannya menjadi simbol persatuan yang megah.',
    icon: Trees,
    color: 'text-green-600',
    position: { top: '50%', left: '60%' }, // Kalimantan
    npc: 'Penjaga Adat',
    reward: 'Simbol Persatuan',
  },
  {
    id: 4,
    sila: 'Kerakyatan yang Dipimpin oleh Hikmat',
    title: 'Musyawarah Desa',
    description: 'Menyelesaikan perbedaan pendapat dalam rapat warga.',
    longDescription: 'Warga desa berdebat tentang penggunaan sumber air. Pimpinlah rapat warga, dengarkan semua aspirasi, dan bantu mereka mencapai mufakat demi kepentingan bersama.',
    icon: Shield,
    color: 'text-red-600',
    position: { top: '70%', left: '75%' }, // Sulawesi
    npc: 'Kepala Desa Arif',
    reward: 'Gada Kebijaksanaan',
  },
  {
    id: 5,
    sila: 'Keadilan Sosial bagi Seluruh Rakyat',
    title: 'Lumbung Keadilan',
    description: 'Membagi sumber daya alam secara adil untuk semua.',
    longDescription: 'Panen raya telah tiba! Tugasmu adalah membantu mengatur hasil panen di lumbung desa dan membagikannya secara adil kepada seluruh warga, tanpa memandang status.',
    icon: Wheat,
    color: 'text-yellow-500',
    position: { top: '55%', left: '90%' }, // Papua
    npc: 'Petani Jujur',
    reward: 'Timbangan Keadilan',
  },
];
