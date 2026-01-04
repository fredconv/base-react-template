import { create } from 'zustand';

interface LanguageState {
  currentLanguage: 'en' | 'fr';
  setLanguage: (language: 'en' | 'fr') => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  currentLanguage: 'en',
  setLanguage: (language) => set({ currentLanguage: language }),
}));
