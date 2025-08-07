import React from 'react';

interface SegmentedControlProps<T extends string> {
  name: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  layout?: 'horizontal' | 'vertical';
}

export const SegmentedControl = <T extends string>({ name, options, value, onChange, label, layout = 'horizontal' }: SegmentedControlProps<T>) => {
  const layoutClasses = layout === 'horizontal' ? 'flex w-full rounded-lg bg-gray-200 p-1' : 'flex flex-col w-full rounded-lg bg-gray-200 p-1 space-y-1';
  const buttonLayoutClasses = layout === 'horizontal' ? 'w-full' : 'w-full';

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3 font-body">{label}</label>
      <div className={layoutClasses}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`${buttonLayoutClasses} rounded-md py-2 text-sm font-medium transition-colors ${
              value === option
                ? 'bg-white text-gray-900 shadow'
                : 'bg-transparent text-gray-600 hover:bg-white/50'
            }`}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};
