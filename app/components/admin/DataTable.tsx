import type { ReactNode } from 'react';

// Types génériques pour le DataTable
export interface Column<T> {
  key: string;
  header: string | ReactNode;
  render: (item: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  headerClassName?: string;
}

export interface DataTableProps<T> {
  items: T[];
  columns: Column<T>[];
  getItemKey: (item: T) => string;
  emptyMessage?: string;

  // Sélection multiple (optionnel)
  selectable?: boolean;
  selectedItems?: Set<string>;
  onSelectAll?: () => void;
  onSelectItem?: (key: string) => void;
  isAllSelected?: boolean;
  selectedCount?: number;

  // Actions par ligne (optionnel)
  rowActions?: (item: T) => ReactNode;

  // Styling personnalisé (optionnel)
  containerClassName?: string;
  tableClassName?: string;
  headerClassName?: string;
  rowClassName?: string | ((item: T) => string);
}

export function DataTable<T>({
  items,
  columns,
  getItemKey,
  emptyMessage = 'Aucune donnée disponible',
  selectable = false,
  selectedItems,
  onSelectAll,
  onSelectItem,
  isAllSelected = false,
  selectedCount = 0,
  rowActions,
  containerClassName = 'bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden',
  tableClassName = 'w-full',
  headerClassName = 'bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700',
  rowClassName = 'hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors',
}: DataTableProps<T>) {
  return (
    <div className={containerClassName}>
      <div className='overflow-x-auto'>
        <table className={tableClassName}>
          <thead className={headerClassName}>
            <tr>
              {/* Colonne de sélection */}
              {selectable && (
                <th className='px-4 py-3 text-center w-12'>
                  <input
                    type='checkbox'
                    checked={isAllSelected}
                    onChange={onSelectAll}
                    className='w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500'
                    aria-label='Tout sélectionner'
                  />
                </th>
              )}

              {/* En-têtes de colonnes */}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={
                    column.headerClassName ||
                    `px-4 py-3 text-${column.align || 'left'} text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider`
                  }>
                  {column.header}
                </th>
              ))}

              {/* Colonne d'actions si présente */}
              {rowActions && (
                <th className='px-4 py-3 text-right text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider'>
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className='divide-y divide-gray-200 dark:divide-gray-700'>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)}
                  className='px-4 py-8 text-center text-gray-500 dark:text-gray-400'>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const itemKey = getItemKey(item);
                const isSelected = selectedItems?.has(itemKey) || false;
                const computedRowClassName =
                  typeof rowClassName === 'function' ? rowClassName(item) : rowClassName;

                return (
                  <tr key={itemKey} className={computedRowClassName}>
                    {/* Checkbox de sélection */}
                    {selectable && (
                      <td className='px-4 py-3 text-center'>
                        <input
                          type='checkbox'
                          checked={isSelected}
                          onChange={() => onSelectItem?.(itemKey)}
                          className='w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500'
                          aria-label={`Sélectionner ${itemKey}`}
                        />
                      </td>
                    )}

                    {/* Cellules de données */}
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={
                          column.className || `px-4 py-3 text-sm text-${column.align || 'left'}`
                        }>
                        {column.render(item)}
                      </td>
                    ))}

                    {/* Actions par ligne */}
                    {rowActions && (
                      <td className='px-4 py-3 whitespace-nowrap text-right text-sm'>
                        {rowActions(item)}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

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
