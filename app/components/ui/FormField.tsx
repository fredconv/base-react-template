import { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  type?: 'text' | 'number' | 'email' | 'url' | 'textarea' | 'select' | 'checkbox';
  defaultValue?: string | number | boolean;
  placeholder?: string;
  helpText?: string;
  required?: boolean;
  min?: number;
  max?: number;
  rows?: number;
  options?: Array<{ value: string; label: string }>;
  checkboxLabel?: string;
  checkboxDescription?: string;
}

/**
 * Composant de champ de formulaire réutilisable
 */
export function FormField({
  label,
  name,
  type = 'text',
  defaultValue,
  placeholder,
  helpText,
  required,
  min,
  max,
  rows = 3,
  options,
  checkboxLabel,
  checkboxDescription,
}: FormFieldProps) {
  const inputClass =
    'w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white';

  if (type === 'checkbox') {
    return (
      <label className='flex items-center gap-3 cursor-pointer'>
        <input
          type='checkbox'
          name={name}
          defaultChecked={defaultValue as boolean}
          className='w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500'
        />
        <div>
          <div className='text-sm font-medium text-gray-900 dark:text-white'>
            {checkboxLabel || label}
          </div>
          {checkboxDescription && (
            <div className='text-xs text-gray-500 dark:text-gray-400'>{checkboxDescription}</div>
          )}
        </div>
      </label>
    );
  }

  return (
    <div>
      <label
        htmlFor={name}
        className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
        {label}
        {required && <span className='text-red-500 ml-1'>*</span>}
      </label>

      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          defaultValue={defaultValue as string}
          placeholder={placeholder}
          rows={rows}
          required={required}
          className={inputClass}
        />
      ) : type === 'select' ? (
        <select
          id={name}
          name={name}
          defaultValue={defaultValue as string}
          required={required}
          className={inputClass}>
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          defaultValue={defaultValue as string | number}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          className={inputClass}
        />
      )}

      {helpText && <p className='mt-1 text-xs text-gray-500 dark:text-gray-400'>{helpText}</p>}
    </div>
  );
}
