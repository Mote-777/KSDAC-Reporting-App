import React, { useState, useRef, useEffect, FC } from 'react';

interface ColorThemeOption {
  name: string;
  primary: string; // tailwind class
  pptx: {
    primary: string; // hex
    isGradient?: boolean;
    gradientColors?: string[];
    [key: string]: any;
  };
  [key: string]: any;
}

interface CustomDropdownProps {
  label: string;
  options: ColorThemeOption[];
  value: ColorThemeOption;
  onChange: (option: ColorThemeOption) => void;
}

const ColorSwatch: FC<{ theme: ColorThemeOption }> = ({ theme }) => {
  const style: React.CSSProperties = {};
  if (theme.pptx.isGradient && theme.pptx.gradientColors) {
    const gradientString = `linear-gradient(to right, ${theme.pptx.gradientColors.map(c => `#${c}`).join(', ')})`;
    style.backgroundImage = gradientString;
  } else {
    style.backgroundColor = `#${theme.pptx.primary}`;
  }
  return <div className="w-6 h-4 rounded-sm border border-slate-400 dark:border-slate-600 flex-shrink-0" style={style}></div>;
};

const CustomDropdown: FC<CustomDropdownProps> = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (option: ColorThemeOption) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-md dark:bg-slate-800 dark:text-white text-left shadow-sm"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center">
          <ColorSwatch theme={value} />
          <span className="ml-3 block truncate">{value.name}</span>
        </span>
        <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ul
          className="absolute z-10 mt-1 w-full bg-white dark:bg-slate-800 shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
          role="listbox"
        >
          {options.map((option) => (
            <li
              key={option.name}
              onClick={() => handleSelect(option)}
              className="text-gray-900 dark:text-white cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-slate-100 dark:hover:bg-slate-700"
              role="option"
              aria-selected={value.name === option.name}
            >
              <div className="flex items-center">
                <ColorSwatch theme={option} />
                <span className={`ml-3 block truncate ${value.name === option.name ? 'font-semibold' : 'font-normal'}`}>
                  {option.name}
                </span>
              </div>

              {value.name === option.name && (
                <span className="text-sky-600 dark:text-sky-400 absolute inset-y-0 right-0 flex items-center pr-4">
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomDropdown;