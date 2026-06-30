export interface Badge {
  id: number;
  shop: string;
  icon: BadgeIcon;
  title: string;
  description: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export type BadgeIcon =
  | 'sparkle'
  | 'star'
  | 'lock'
  | 'truck'
  | 'shield'
  | 'heart'
  | 'check'
  | 'clock';

export const ALLOWED_ICONS: BadgeIcon[] = [
  'sparkle',
  'star',
  'lock',
  'truck',
  'shield',
  'heart',
  'check',
  'clock',
];

export const ICON_LABELS: Record<BadgeIcon, string> = {
  sparkle: 'Sparkle (Trust)',
  star: 'Star (Reviews)',
  lock: 'Lock (Security)',
  truck: 'Truck (Shipping)',
  shield: 'Shield (Protection)',
  heart: 'Heart (Favorite)',
  check: 'Check (Guarantee)',
  clock: 'Clock (Fast)',
};

export interface ShopSetting {
  id: number;
  shop: string;
  sectionTitle: string;
}
