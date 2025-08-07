import React from 'react';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  valueLabel?: (value: number) => string;
}

export const Slider: React.FC<SliderProps> = ({ label, min, max, step, value, onChange, valueLabel }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3 font-body">{label}</label>
      <div className="flex items-center space-x-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        {valueLabel && <span className="text-sm text-gray-600 font-medium">{valueLabel(value)}</span>}
      </div>
    </div>
  );
};
