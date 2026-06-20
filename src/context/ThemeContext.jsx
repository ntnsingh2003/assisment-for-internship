import { createContext, useContext, useState, useEffect } from 'react';

// ─── Theme Definitions ────────────────────────────────────────────────────────
export const THEMES = {
  dark: {
    id: 'dark',
    label: 'Dark',
    preview: ['#0B0F19', '#111827', '#2563EB'],
    vars: {
      '--bg-primary':  '#0B0F19',
      '--bg-card':     '#111827',
      '--bg-input':    '#0D131F',
      '--border':      '#1F2937',
      '--border-subtle': '#374151',
    },
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight',
    preview: ['#020408', '#080D14', '#1D4ED8'],
    vars: {
      '--bg-primary':  '#020408',
      '--bg-card':     '#080D14',
      '--bg-input':    '#040709',
      '--border':      '#0D1117',
      '--border-subtle': '#161B22',
    },
  },
  slate: {
    id: 'slate',
    label: 'Slate',
    preview: ['#0F172A', '#1E293B', '#3B82F6'],
    vars: {
      '--bg-primary':  '#0F172A',
      '--bg-card':     '#1E293B',
      '--bg-input':    '#0F1929',
      '--border':      '#334155',
      '--border-subtle': '#475569',
    },
  },
  navy: {
    id: 'navy',
    label: 'Navy',
    preview: ['#0A1628', '#112240', '#0EA5E9'],
    vars: {
      '--bg-primary':  '#0A1628',
      '--bg-card':     '#112240',
      '--bg-input':    '#091325',
      '--border':      '#1E3A5F',
      '--border-subtle': '#2A4A72',
    },
  },
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian',
    preview: ['#0C0C0F', '#18181B', '#6366F1'],
    vars: {
      '--bg-primary':  '#0C0C0F',
      '--bg-card':     '#18181B',
      '--bg-input':    '#0A0A0D',
      '--border':      '#27272A',
      '--border-subtle': '#3F3F46',
    },
  },
};

// ─── Context ─────────────────────────────────────────────────────────────────
const ThemeContext = createContext(null);

function applyTheme(theme) {
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    return localStorage.getItem('dsi-theme') || 'dark';
  });

  const theme = THEMES[themeId] || THEMES.dark;

  useEffect(() => {
    applyTheme(theme);
    localStorage.setItem('dsi-theme', themeId);
  }, [themeId, theme]);

  // Apply on first mount
  useEffect(() => {
    applyTheme(THEMES[themeId] || THEMES.dark);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ThemeContext.Provider value={{ themeId, theme, setThemeId, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
