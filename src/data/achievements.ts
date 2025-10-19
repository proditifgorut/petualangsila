import { Star, Shield, Award, Gem, LucideIcon } from 'lucide-react';

export interface Achievement {
  id: number;
  missionId: number;
  name: string;
  icon: LucideIcon;
  color: string;
}

export const achievementsData: Achievement[] = [
  { id: 1, missionId: 1, name: 'Pejuang Ketuhanan', icon: Star, color: 'text-yellow-400' },
  { id: 2, missionId: 2, name: 'Penjaga Kemanusiaan', icon: Shield, color: 'text-gray-500' },
  { id: 3, missionId: 3, name: 'Pilar Persatuan', icon: Award, color: 'text-green-600' },
  { id: 4, missionId: 4, name: 'Gada Kebijaksanaan', icon: Gem, color: 'text-red-600' },
  { id: 5, missionId: 5, name: 'Timbangan Keadilan', icon: Shield, color: 'text-yellow-500' },
];
