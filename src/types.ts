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

export const ICON_DEFAULTS: Record<BadgeIcon, { title: string; description: string }> = {
  sparkle: { title: 'Trusted by 10,000+ Customers', description: 'Join thousands of happy shoppers worldwide' },
  star: { title: '4.9/5 Star Reviews', description: 'Rated excellent by verified buyers' },
  lock: { title: 'Secure Checkout', description: '256-bit SSL encryption on every transaction' },
  truck: { title: 'Free Shipping', description: 'Complimentary delivery on orders over $50' },
  shield: { title: 'Money-Back Guarantee', description: '30-day hassle-free returns & full refund' },
  heart: { title: 'Ethically Made', description: 'Sustainably sourced & crafted with care' },
  check: { title: 'Quality Guaranteed', description: 'Every item inspected before shipping' },
  clock: { title: 'Fast Processing', description: 'Orders shipped within 24 hours' },
};

export interface ShopSetting {
  id: number;
  shop: string;
  sectionTitle: string;
}
