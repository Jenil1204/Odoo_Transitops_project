import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const themeColors = {
  light: {
    bg: {
      primary: '#f8fafc',
      secondary: '#f1f5f9',
      tertiary: '#e2e8f0',
      card: '#ffffff',
      hover: '#f0f4f8',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      tertiary: '#64748b',
      inverse: '#ffffff',
    },
    border: '#e2e8f0',
    accent: {
      primary: '#3b82f6',
      secondary: '#0ea5e9',
      success: '#16a34a',
      warning: '#ea580c',
      danger: '#dc2626',
    },
  },
  dark: {
    bg: {
      primary: '#0f172a',
      secondary: '#1e293b',
      tertiary: '#334155',
      card: '#1e293b',
      hover: '#334155',
    },
    text: {
      primary: '#f1f5f9',
      secondary: '#cbd5e1',
      tertiary: '#94a3b8',
      inverse: '#0f172a',
    },
    border: '#334155',
    accent: {
      primary: '#60a5fa',
      secondary: '#22d3ee',
      success: '#34d399',
      warning: '#fbbf24',
      danger: '#f87171',
    },
  },
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('transitops_theme') || 'light';
  });

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('transitops_theme', theme);
    
    // Apply CSS variables for theme colors
    const colors = themeColors[theme];
    Object.entries(colors).forEach(([category, values]) => {
      if (typeof values === 'object') {
        Object.entries(values).forEach(([key, value]) => {
          document.documentElement.style.setProperty(`--color-${category}-${key}`, value);
        });
      }
    });
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === 'light' ? 'dark' : 'light'));

  const colors = themeColors[theme];

  const value = useMemo(() => ({ 
    theme, 
    toggleTheme, 
    colors,
    isDark: theme === 'dark',
  }), [theme, colors]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
