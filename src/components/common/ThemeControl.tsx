'use client';

import { useEffect, useState } from 'react';

type Theme = 'system' | 'light' | 'dark';
const key = 'portfolio-theme';

export function ThemeControl() {
  const [theme, setTheme] = useState<Theme>('system');
  useEffect(() => {
    const saved = document.documentElement.dataset.theme;
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);

  return (
    <label className="theme-control">
      <span className="theme-label">테마</span>
      <select aria-label="화면 테마" value={theme} onChange={(event) => {
        const value = event.target.value as Theme;
        setTheme(value);
        if (value === 'system') delete document.documentElement.dataset.theme;
        else document.documentElement.dataset.theme = value;
        try { localStorage.setItem(key, value); } catch {}
      }}>
        <option value="system">시스템</option>
        <option value="light">라이트</option>
        <option value="dark">다크</option>
      </select>
    </label>
  );
}
