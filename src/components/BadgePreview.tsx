import type { Badge } from '../types';
import type { BadgeIcon } from '../types';
import { ICON_DEFAULTS } from '../types';

const ICONS: Record<BadgeIcon, React.ReactNode> = {
  sparkle: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 16.4 5.7 21l2.3-7L2 9.4h7.6z" />
    </svg>
  ),
  star: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  lock: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  truck: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  shield: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  heart: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  check: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  clock: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

interface BadgePreviewProps {
  badges: Badge[];
  sectionTitle: string;
}

export default function BadgePreview({ badges, sectionTitle }: BadgePreviewProps) {
  const DEFAULT_PREVIEW: Array<{ icon: BadgeIcon; title: string; description: string }> = [
    { icon: 'truck', ...ICON_DEFAULTS.truck },
    { icon: 'shield', ...ICON_DEFAULTS.shield },
    { icon: 'lock', ...ICON_DEFAULTS.lock },
    { icon: 'clock', ...ICON_DEFAULTS.clock },
  ];

  const items = badges.length > 0 ? badges : DEFAULT_PREVIEW;
  const isDefault = badges.length === 0;
  const displayTitle = sectionTitle || (isDefault ? 'Why Shop With Us' : '');

  return (
    <div style={styles.wrapper}>
      {isDefault && <p style={styles.hint}>Sample preview</p>}
      <div style={styles.storefront}>
        {displayTitle && <h3 style={styles.title}>{displayTitle}</h3>}
        <div style={styles.list}>
          {items.map((badge, index) => (
            <div key={'id' in badge ? badge.id : index} style={styles.item}>
              <span style={styles.icon}>
                {ICONS[badge.icon] ?? ICONS.check}
              </span>
              <div style={styles.text}>
                <span style={styles.label}>{badge.title}</span>
                {badge.description && (
                  <span style={styles.desc}>{badge.description}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    border: '1px solid #e1e3e5',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  hint: {
    textAlign: 'center',
    padding: '8px 16px 0',
    color: '#8c9196',
    margin: 0,
    fontSize: '12px',
    fontStyle: 'italic',
  },
  storefront: {
    backgroundColor: '#ffffff',
    padding: '24px 20px',
    borderTop: '1px solid #e5e5e5',
    borderBottom: '1px solid #e5e5e5',
  },
  title: {
    fontSize: '13px',
    fontWeight: 700,
    color: '#333333',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '0 0 20px',
    textAlign: 'center',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  item: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  icon: {
    flexShrink: 0,
    width: '24px',
    height: '24px',
    color: '#333333',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '1px',
  },
  text: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#333333',
    lineHeight: 1.3,
  },
  desc: {
    fontSize: '13px',
    color: '#666666',
    lineHeight: 1.4,
  },
};
