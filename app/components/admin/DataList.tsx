import type { ReactNode } from 'react';

export interface DataListProps<T> {
  items: T[];
  getItemKey: (item: T) => string;
  emptyMessage?: string;

  // Sélection multiple (optionnel)
  selectable?: boolean;
  selectedItems?: Set<string>;
  onSelectAll?: () => void;
  onSelectItem?: (key: string) => void;
  isAllSelected?: boolean;
  selectedCount?: number;

  // Rendu de chaque item
  renderItem: (item: T, isSelected: boolean) => ReactNode;

  // En-tête personnalisé
  header?: ReactNode;
  headerLabel?: string;

  // Styling personnalisé (optionnel)
  containerClassName?: string;
  headerClassName?: string;
  itemClassName?: string | ((item: T) => string);
}

export function DataList<T>({
  items,
  getItemKey,
  emptyMessage = 'Aucune donnée disponible',
  selectable = false,
  selectedItems,
  onSelectAll,
  isAllSelected = false,
  selectedCount = 0,
  renderItem,
  header,
  headerLabel,
  containerClassName = 'bg-white dark:bg-gray-800 rounded-lg shadow-md divide-y divide-gray-200 dark:divide-gray-700',
  headerClassName = 'p-4 bg-gray-50 dark:bg-gray-700/50',
  itemClassName = 'p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50',
}: DataListProps<T>) {
  return (
    <div className={containerClassName}>
      {/* En-tête avec sélection */}
      <div className={headerClassName}>
        {header || (
          <div className='flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300'>
            <div className='flex items-center gap-3 flex-1'>
              {selectable && (
                <input
                  type='checkbox'
                  checked={isAllSelected}
                  onChange={onSelectAll}
                  className='w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500'
                  aria-label='Tout sélectionner'
                />
              )}
              <span>
                {headerLabel || 'Items'} ({items.length})
              </span>
              {selectable && selectedCount > 0 && (
                <span className='text-blue-600 dark:text-blue-400'>
                  ({selectedCount} sélectionné{selectedCount > 1 ? 's' : ''})
                </span>
              )}
            </div>
            <span>Actions</span>
          </div>
        )}
      </div>

      {/* Liste des items */}
      {items.length === 0 ? (
        <div className='p-8 text-center text-gray-500 dark:text-gray-400'>{emptyMessage}</div>
      ) : (
        items.map((item) => {
          const itemKey = getItemKey(item);
          const isSelected = selectedItems?.has(itemKey) || false;
          const computedItemClassName =
            typeof itemClassName === 'function' ? itemClassName(item) : itemClassName;

          return (
            <div key={itemKey} className={computedItemClassName}>
              {renderItem(item, isSelected)}
            </div>
          );
        })
      )}

      {/* Footer avec info de sélection */}
      {selectable && selectedCount > 0 && (
        <div className='px-4 py-3 bg-blue-50 dark:bg-blue-900/20 border-t border-blue-200 dark:border-blue-800'>
          <p className='text-sm text-blue-700 dark:text-blue-300'>
            {selectedCount} élément{selectedCount > 1 ? 's' : ''} sélectionné
            {selectedCount > 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
}
