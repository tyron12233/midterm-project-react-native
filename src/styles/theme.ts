const lightColors = {
  background: '#F2F2F7',
  surface: '#FAFAFA',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  primary: '#fe6262',
  secondary: '#5856D6',
  success: '#34C759',
  danger: '#FF3B30',
  warning: '#FF9500',
  border: '#E5E5EA',
  searchBar: '#F2F2F7',
  inputBackground: '#FFFFFF',
  tabBar: '#FBFBFB',
  modalOverlay: 'rgba(0,0,0,0.4)',
  modalBackground: '#FFFFFF',
  badgeBg: '#FF3B30',
  removeIcon: '#C7C7CC',
  pastelBlue: '#E3F2FD',
  pastelGreen: '#E8F5E9',
  pastelRed: '#FFEBEE',
  pastelPurple: '#F3E5F5',
};

const darkColors: typeof lightColors = {
  background: '#000000',
  surface: '#1C1C1E',
  card: '#2C2C2E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  success: '#30D158',
  danger: '#FF453A',
  warning: '#FF9F0A',
  border: '#38383A',
  searchBar: '#1C1C1E',
  inputBackground: '#2C2C2E',
  tabBar: '#1C1C1E',
  modalOverlay: 'rgba(0,0,0,0.6)',
  modalBackground: '#2C2C2E',
  badgeBg: '#FF453A',
  removeIcon: '#636366',
  pastelBlue: '#1C3A5E',
  pastelGreen: '#1C3A2A',
  pastelRed: '#3A1C1C',
  pastelPurple: '#2E1C3A',
};

export type ThemeColors = typeof lightColors;

export const getTheme = (isDark: boolean) => ({
  colors: isDark ? darkColors : lightColors,
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  borderRadius: {
    s: 8,
    m: 12,
    l: 16,
    xl: 24,
  },
});

// Default light theme for static imports during transition
export const theme = getTheme(false);
