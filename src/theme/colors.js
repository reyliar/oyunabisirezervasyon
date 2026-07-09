// ==========================================================================
// OYUN ABİSİ ANİMASYON - GOLD LUXURY DESIGN SYSTEM
// Siteyle birebir uyumlu: oyunabisianimasyon.com
// Font: Outfit (Google Fonts) - weights 300-900
// ==========================================================================

export const Colors = {
  // Ana marka renkleri - Gold & Bronze
  primary: '#C9A344',           // Bright Gold hsl(38,55%,55%)
  primaryDark: '#9B7528',       // Deep Gold hsl(38,60%,38%)
  primaryLight: '#F7F2E3',      // Champagne hsl(38,55%,93%)
  secondary: '#8F6E51',         // Bronze hsl(25,25%,45%)
  secondaryLight: '#F2EDE7',    // Light bronze hsl(25,25%,92%)

  // Vurgu
  accent: '#C4943A',            // Accent gold hsl(38,65%,48%)
  accentLight: '#F9F3E5',       // Light accent hsl(38,65%,90%)

  // Arka plan
  background: '#FAF8F5',        // Warm cream hsl(40,20%,97%)
  surface: '#FFFFFF',           // White
  card: 'rgba(255,255,255,0.9)', // Glass card
  glassBg: 'rgba(250,248,245,0.8)',

  // Metin
  textPrimary: '#222228',       // Near black hsl(240,10%,15%)
  textSecondary: '#6E6E7A',     // Gray hsl(240,8%,45%)
  textLight: '#FFFFFF',         // White
  textGold: '#C9A344',          // Gold text
  textDark: '#1A1A1E',          // Darker for contrast

  // Gradient (gold to deep gold)
  gradientStart: '#D4AF37',
  gradientEnd: '#9B7528',
  gradientGold: ['#D4AF37', '#C9A344', '#9B7528'],

  // Durum renkleri
  success: '#2D8A4E',           // hsl(145,60%,42%)
  successLight: '#E8F5EC',      // hsl(145,60%,92%)
  warning: '#E5A11D',           // hsl(40,85%,52%)
  warningLight: '#FDF5E0',      // hsl(40,85%,92%)
  error: '#D84048',             // hsl(355,75%,55%)
  errorLight: '#FDE8EA',        // hsl(355,75%,92%)
  info: '#6E6E7A',

  // Kenarlık
  border: '#EBE5D8',            // hsl(40,15%,88%)
  divider: '#F0EBF5',

  // Gold glass effect
  glassBorder: 'rgba(205,160,82,0.15)',
  glassBlur: 16,
};

// Font ailesi - siteyle aynı (Outfit Google Font)
// PostScript adlarıyla kullanılır: her ağırlık ayrı font ailesi
export const Fonts = {
  light: 'Outfit_300Light',
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
  extrabold: 'Outfit_800ExtraBold',
  black: 'Outfit_900Black',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  section: 100,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
  title: 34,
  hero: 40,
  sectionTitle: 38,
};

export const BorderRadius = {
  sm: 6,
  md: 12,
  lg: 20,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#8F6E51',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  md: {
    shadowColor: '#8F6E51',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 4,
  },
  lg: {
    shadowColor: '#8F6E51',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.12,
    shadowRadius: 25,
    elevation: 8,
  },
  glow: {
    shadowColor: '#C9A344',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
};

export const Transitions = {
  fast: 200,
  normal: 300,
  slow: 500,
};
