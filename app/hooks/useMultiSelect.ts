import { useState } from 'react';

/**
 * Hook pour gérer la sélection multiple d'éléments
 * @param items - Tableau des éléments disponibles
 * @param getKey - Fonction pour extraire la clé unique de chaque élément
 * @returns État et fonctions pour gérer la sélection
 */
export function useMultiSelect<T>(items: T[], getKey: (item: T) => string) {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const handleSelectAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(items.map(getKey)));
    }
  };

  const handleSelectItem = (key: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(key)) {
      newSelected.delete(key);
    } else {
      newSelected.add(key);
    }
    setSelectedItems(newSelected);
  };

  const clearSelection = () => {
    setSelectedItems(new Set());
  };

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
