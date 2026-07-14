// Design Tokens - KampusMarket Premium
// Palet warna: Dark navy + Purple gradient + Coral accent
export const COLORS = {
  // Primary palette
  primary: '#7C3AED',       // violet-600
  primaryLight: '#A78BFA',  // violet-400
  primaryDark: '#5B21B6',   // violet-800
  primaryBg: '#F5F3FF',     // violet-50

  // Accent
  accent: '#F97316',        // orange-500
  accentLight: '#FED7AA',   // orange-200

  // Background
  bg: '#F8F7FF',            // off-white with hint of violet
  bgCard: '#FFFFFF',
  bgDark: '#0F0A1E',

  // Text
  textPrimary: '#1C1033',   // very dark violet
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textWhite: '#FFFFFF',

  // Status
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',

  // UI
  border: '#EDE9FE',        // violet-100
  separator: '#F3F4F6',
  overlay: 'rgba(124, 58, 237, 0.08)',

  // Wishlist
  wishlist: '#F43F5E',
};

export const FONTS = {
  // Weight
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',

  // Size
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 28,
  xxxl: 34,
};

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 100,
};

export const SHADOW = {
  soft: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  card: {
    shadowColor: '#1C1033',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 6,
  },
  strong: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
};
