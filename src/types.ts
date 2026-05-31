export type ModalType = 'none' | 'join' | 'more' | 'contact' | 'course' | 'pricing' | 'tutor' | 'admission' | 'about';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  hasSpecialIcon?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PlayerData {
  name: string;
  number: number;
  position: string;
  image: string;
  colorName: string;
  colorHex: string;
  id: string;
  marketValue: string;
  credits: string;
  styleReport: string;
  stats: {
    label: string;
    value: string;
  }[];
}

