'use client';
import * as React from 'react';
import { cn } from '@sms-pro/ui';
import { ChevronDown, X } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  className?: string;
  name?: string;
  id?: string;
}

export function Select({
  label,
  placeholder = 'Sélectionner...',
  options,
  value,
  onChange,
  disabled = false,
  required = false,
  error,
  className,
  name,
  id,
}: SelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [focusedIndex, setFocusedIndex] = React.useState(-1);
  const selectRef = React.useRef<HTMLDivElement>(null);
  const generatedId = React.useId();
  const selectId = id || generatedId;

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const enabledOptions = options.filter(o => !o.disabled);
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(0);
        } else {
          setFocusedIndex(prev => Math.min(prev + 1, Math.max(0, enabledOptions.length - 1)));
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (isOpen) {
          setFocusedIndex(prev => Math.max(prev - 1, 0));
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (isOpen && focusedIndex >= 0 && focusedIndex < enabledOptions.length) {
          const option = enabledOptions[focusedIndex];
          if (option) {
            onChange?.(option.value);
            setIsOpen(false);
            setFocusedIndex(-1);
          }
        } else {
          setIsOpen(!isOpen);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setFocusedIndex(-1);
        break;
      case 'Tab':
        setIsOpen(false);
        setFocusedIndex(-1);
        break;
    }
  };

  const handleOptionClick = (optionValue: string) => {
    onChange?.(optionValue);
    setIsOpen(false);
    setFocusedIndex(-1);
  };

  const selectedOption = options.find(o => o.value === value);
  const enabledOptions = options.filter(o => !o.disabled);

  return (
    <div className={cn('w-full', className)} ref={selectRef}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-700 mb-1">
          {label} {required && <span className="text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          id={selectId}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={`${selectId}-options`}
          className={cn(
            'w-full flex items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent',
            disabled
              ? 'bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed'
              : error
              ? 'border-red-500 bg-red-50 text-slate-900'
              : 'border-slate-300 bg-white text-slate-900 hover:border-teal-400'
          )}
        >
          <span className={cn('truncate flex-1', value ? 'text-slate-900' : 'text-slate-400')}>
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 flex-shrink-0 ml-2 transition-transform',
              isOpen && 'rotate-180',
              disabled ? 'text-slate-400' : 'text-slate-600'
            )}
            aria-hidden="true"
          />
        </button>
        {error && (
          <p id={`${selectId}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        {isOpen && (
          <ul
            id={`${selectId}-options`}
            role="listbox"
            aria-label={label || 'Options'}
            className="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-md border border-slate-300 bg-white shadow-lg py-1"
          >
            {options.map((option, index) => {
              const isEnabledOption = enabledOptions.findIndex(o => o.value === option.value);
              const isOptionFocused = focusedIndex === isEnabledOption;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={value === option.value}
                  aria-disabled={option.disabled}
                  className={cn(
                    'px-3 py-2 text-sm cursor-pointer transition-colors',
                    option.disabled
                      ? 'text-slate-400 cursor-not-allowed'
                      : isOptionFocused
                      ? 'bg-teal-100 text-teal-900'
                      : value === option.value
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                  onClick={() => !option.disabled && handleOptionClick(option.value)}
                  onMouseEnter={() => !option.disabled && setFocusedIndex(isEnabledOption)}
                >
                  {option.label}
                </li>
              );
            })}
            {enabledOptions.length === 0 && (
              <li className="px-3 py-2 text-sm text-slate-400 text-center">Aucune option disponible</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export interface MultiSelectProps extends Omit<SelectProps, 'value' | 'onChange'> {
  value?: string[];
  onChange?: (values: string[]) => void;
  maxSelected?: number;
  removable?: boolean;
}

export function MultiSelect({
  label,
  placeholder = 'Sélectionner...',
  options,
  value = [],
  onChange,
  disabled = false,
  required = false,
  error,
  className,
  maxSelected,
  removable = true,
  name,
  id,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [focusedIndex, setFocusedIndex] = React.useState(-1);
  const selectRef = React.useRef<HTMLDivElement>(null);
  const generatedId = React.useId();
  const selectId = id || generatedId;

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const enabledOptions = options.filter(o => !o.disabled);
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(0);
        } else {
          setFocusedIndex(prev => Math.min(prev + 1, enabledOptions.length - 1));
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (isOpen) {
          setFocusedIndex(prev => Math.max(prev - 1, 0));
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (isOpen && focusedIndex >= 0 && focusedIndex < enabledOptions.length) {
          const option = enabledOptions[focusedIndex];
          if (option) {
            toggleOption(option.value);
          }
        } else {
          setIsOpen(!isOpen);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setFocusedIndex(-1);
        break;
      case 'Tab':
        setIsOpen(false);
        setFocusedIndex(-1);
        break;
    }
  };

  const toggleOption = (optionValue: string) => {
    const newValues = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : maxSelected && value.length >= maxSelected
      ? value
      : [...value, optionValue];
    onChange?.(newValues);
  };

  const removeValue = (optionValue: string) => {
    onChange?.(value.filter(v => v !== optionValue));
  };

  const selectedOptions = options.filter(o => value.includes(o.value));
  const enabledOptions = options.filter(o => !o.disabled);

  return (
    <div className={cn('w-full', className)} ref={selectRef}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-700 mb-1">
          {label} {required && <span className="text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          id={selectId}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={`${selectId}-options`}
          className={cn(
            'w-full flex flex-wrap items-center gap-1.5 rounded-md border px-3 py-2 text-sm transition-colors min-h-[42px]',
            'focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent',
            disabled
              ? 'bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed'
              : error
              ? 'border-red-500 bg-red-50 text-slate-900'
              : 'border-slate-300 bg-white text-slate-900 hover:border-teal-400'
          )}
        >
          {selectedOptions.length > 0 ? (
            selectedOptions.map(opt => (
              <span
                key={opt.value}
                className="inline-flex items-center gap-1 rounded bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800"
              >
                {opt.label}
                {removable && !disabled && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeValue(opt.value); }}
                    className="rounded p-0.5 text-teal-600 hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    aria-label={`Supprimer ${opt.label}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </span>
            ))
          ) : (
            <span className="text-slate-400">{placeholder}</span>
          )}
          <ChevronDown
            className={cn(
              'h-4 w-4 flex-shrink-0 ml-2 transition-transform',
              isOpen && 'rotate-180',
              disabled ? 'text-slate-400' : 'text-slate-600'
            )}
            aria-hidden="true"
          />
        </button>
        {error && (
          <p id={`${selectId}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        {isOpen && (
          <ul
            id={`${selectId}-options`}
            role="listbox"
            aria-label={label || 'Options'}
            aria-multiselectable="true"
            className="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-md border border-slate-300 bg-white shadow-lg py-1"
          >
            {options.map((option, index) => {
              const isEnabledOption = enabledOptions.findIndex(o => o.value === option.value);
              const isOptionFocused = focusedIndex === isEnabledOption;
              const isSelected = value.includes(option.value);
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 text-sm cursor-pointer transition-colors',
                    option.disabled
                      ? 'text-slate-400 cursor-not-allowed'
                      : isOptionFocused
                      ? 'bg-teal-100 text-teal-900'
                      : isSelected
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                  onClick={() => !option.disabled && toggleOption(option.value)}
                  onMouseEnter={() => !option.disabled && setFocusedIndex(isEnabledOption)}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={option.disabled || (maxSelected ? value.length >= maxSelected && !isSelected : false)}
                    className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                  <span>{option.label}</span>
                </li>
              );
            })}
            {enabledOptions.length === 0 && (
              <li className="px-3 py-2 text-sm text-slate-400 text-center">Aucune option disponible</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}