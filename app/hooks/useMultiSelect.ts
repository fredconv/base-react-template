import { useCallback, useState } from 'react';

/**
 * Hook pour gérer la sélection multiple d'éléments
 * Optimisé avec useCallback pour éviter les re-renders inutiles
 * @param items - Tableau des éléments disponibles
 * @param getKey - Fonction pour extraire la clé unique de chaque élément
 * @returns État et fonctions pour gérer la sélection
 */
export function useMultiSelect<T>(items: T[], getKey: (item: T) => string) {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const handleSelectAll = useCallback(() => {
    setSelectedItems((prev) => {
      if (prev.size === items.length) {
        return new Set();
      }
      return new Set(items.map(getKey));
    });
  }, [items, getKey]);

  const handleSelectItem = useCallback((key: string) => {
    setSelectedItems((prev) => {
      const newSelected = new Set(prev);
      if (newSelected.has(key)) {
        newSelected.delete(key);
      } else {
        newSelected.add(key);
      }
      return newSelected;
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedItems(new Set());
  }, []);

  const isAllSelected = items.length > 0 && selectedItems.size === items.length;
  const hasSelection = selectedItems.size > 0;

  return {
    selectedItems,
    handleSelectAll,
    handleSelectItem,
    clearSelection,
    isAllSelected,
    hasSelection,
    selectedCount: selectedItems.size,
  };
}
