import { createJSONStorage, persist } from 'zustand/middleware';

import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface UIState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

/**
 * Store UI avec persistance du thème dans localStorage
 * Le thème sélectionné est automatiquement sauvegardé et restauré
 */
export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'ui-storage', // Clé dans localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);
