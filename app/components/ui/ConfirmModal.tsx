import { Form } from 'react-router';
import { ReactNode } from 'react';

interface ConfirmModalProps {
  title: string;
  children: ReactNode;
  isSubmitting?: boolean;
  onCancel: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  confirmButtonClass?: string;
  formAction?: string;
  formData?: Record<string, string | string[]>;
}

/**
 * Modal de confirmation réutilisable
 */
export function ConfirmModal({
  title,
  children,
  isSubmitting = false,
  onCancel,
  onConfirm,
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  confirmButtonClass = 'bg-red-600 hover:bg-red-700',
  formAction,
  formData,
}: ConfirmModalProps) {
  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
      <div className='bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto'>
        <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-4'>{title}</h3>

        <div className='mb-6'>{children}</div>

        <div className='flex gap-3 justify-end'>
          <button
            onClick={onCancel}
            className='px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors'>
            {cancelText}
          </button>

          {formAction ? (
            <Form method='post'>
              <input type='hidden' name='_action' value={formAction} />
              {formData &&
                Object.entries(formData).map(([key, value]) =>
                  Array.isArray(value) ? (
                    value.map((v, i) => (
                      <input key={`${key}-${i}`} type='hidden' name={key} value={v} />
                    ))
                  ) : (
                    <input key={key} type='hidden' name={key} value={value} />
                  )
                )}
              <button
                type='submit'
                disabled={isSubmitting}
                className={`px-4 py-2 text-white rounded transition-colors disabled:opacity-50 ${confirmButtonClass}`}>
                {isSubmitting ? 'En cours...' : confirmText}
              </button>
            </Form>
          ) : (
            <button
              onClick={onConfirm}
              disabled={isSubmitting}
              className={`px-4 py-2 text-white rounded transition-colors disabled:opacity-50 ${confirmButtonClass}`}>
              {isSubmitting ? 'En cours...' : confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
