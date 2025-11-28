import { useState, useMemo, useEffect } from 'react';
import type { Theme } from '@mui/material/styles';
import { lightTheme, darkTheme } from '../theme';

const THEME_KEY = 'app_theme_mode';

export function useThemeMode() {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem(THEME_KEY, mode);
  }, [mode]);

  const theme: Theme = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode]);

  const toggleTheme = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  return { theme, mode, toggleTheme };
}

