'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';

export const useDarkMode = () => {
  const { darkMode, toggleDarkMode } = useGameStore();

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode !== null) {
      const isDark = JSON.parse(savedMode);
      if (isDark !== darkMode) {
        toggleDarkMode();
      }
    }
  }, []);

  useEffect(() => {
    const htmlElement = document.documentElement;
    if (darkMode) {
      htmlElement.classList.add('dark');
      document.body.className = 'dark-mode';
    } else {
      htmlElement.classList.remove('dark');
      document.body.className = 'light-mode';
    }
  }, [darkMode]);

  return { darkMode, toggleDarkMode };
};
