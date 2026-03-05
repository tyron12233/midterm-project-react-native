export const theme = {
  colors: {
    background: '#F2F2F7', // iOS System Gray 6
    card: '#FFFFFF',
    text: '#000000',
    textSecondary: '#8E8E93', // iOS System Gray
    primary: '#007AFF', // iOS Blue
    secondary: '#5856D6', // iOS Indigo
    success: '#34C759', // iOS Green
    danger: '#FF3B30', // iOS Red
    warning: '#FF9500', // iOS Orange
    border: '#E5E5EA', // iOS System Gray 5
    
    // Pastel palette options
    pastelBlue: '#E3F2FD',
    pastelGreen: '#E8F5E9',
    pastelRed: '#FFEBEE',
    pastelPurple: '#F3E5F5',
  },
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
    l: 16, // "ROUNDED" requirement emphasis
    xl: 24,
  },
  shadows: {
    card: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 2,
    },
  },
};
