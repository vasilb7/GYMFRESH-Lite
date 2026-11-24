'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

type ErrorTone = 'coral' | 'red';

interface BaseFieldProps {
  id?: string;
  label: string;
  error?: string;
  errorTone?: ErrorTone;
  notchClassName?: string;
  containerClassName?: string;
}

export interface FloatingInputProps
  extends BaseFieldProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'placeholder' | 'onChange' | 'value'> {
  value: string;
  onValueChange: (value: string) => void;
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
  inputBgClassName?: string;
  variant?: 'boxed' | 'dark-underline';
}

export interface FloatingSelectProps
  extends BaseFieldProps,
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> {
  value: string;
  onValueChange: (value: string) => void;
  floatingLabel?: string;
  selectBgClassName?: string;
  children: React.ReactNode;
}

export interface FloatingTextareaProps
  extends BaseFieldProps,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'placeholder' | 'onChange' | 'value'> {
  value: string;
  onValueChange: (value: string) => void;
  textareaBgClassName?: string;
}

function getErrorBorderClass(tone: ErrorTone): string {
  return tone === 'coral' ? 'border-[#f44861]' : 'border-red-600';
}

function getErrorTextClass(tone: ErrorTone): string {
  return tone === 'coral' ? 'text-[#f44861]' : 'text-red-600';
}

/**
 * Unified floating-placeholder input matching the design-vb specification.
 * Floats strictly when focused or when actual non-empty value is present,
 * staying down at rest and preventing browser autofill/paste highlight tints.
 */
export function FloatingInput({
  id,
  label,
  value,
  onValueChange,
  error,
  errorTone = 'red',
  leftAdornment,
  rightAdornment,
  notchClassName = 'bg-white',
  inputBgClassName = 'bg-white',
  variant = 'boxed',
  containerClassName = '',
  className = '',
  onFocus,
  onBlur,
  ...rest
}: FloatingInputProps) {
  const autoId = useId();
  const resolvedId = id ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Sync only when the DOM input genuinely contains pre-filled characters
  useEffect(() => {
    const syncNativeValue = () => {
      if (!inputRef.current) return;
      const nativeVal = inputRef.current.value;
      if (nativeVal.length > 0 && nativeVal !== value) {
        onValueChange(nativeVal);
      }
    };

    const timers = [50, 200, 600].map((ms) => setTimeout(syncNativeValue, ms));
    return () => timers.forEach(clearTimeout);
  }, [value, onValueChange]);

  const isFloating = isFocused || value.length > 0;

  if (variant === 'dark-underline') {
    return (
      <div className={`w-full ${containerClassName}`}>
        <div className="relative flex items-center w-full">
          <input
            ref={inputRef}
            id={resolvedId}
            value={value}
            placeholder=" "
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            onChange={(e) => onValueChange(e.target.value)}
            className={`vb-floating-input-dark peer w-full h-9 bg-transparent text-white text-xs sm:text-sm focus:outline-none ${
              rightAdornment ? 'pr-8' : ''
            } ${className}`}
            {...rest}
          />
          <label
            htmlFor={resolvedId}
            className={`pointer-events-none absolute left-0 transition-all duration-200 bg-transparent ${
              isFloating
                ? '-top-3.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-300'
                : 'top-1/2 -translate-y-1/2 text-xs sm:text-sm text-zinc-300'
            }`}
          >
            {label}
          </label>
          {rightAdornment}
        </div>
        {error && <p className={`text-xs mt-1 ${getErrorTextClass(errorTone)}`}>{error}</p>}
      </div>
    );
  }

  const { type: inputType, className: _unusedRestClass, ...inputRest } = rest as typeof rest & {
    className?: string;
  };
  const isDateEmpty = inputType === 'date' && value.length === 0;
  const paddingLeft = leftAdornment ? 'pl-10' : 'pl-4';
  const paddingRight = rightAdornment ? 'pr-10' : 'pr-4';
  const borderClass = error
    ? getErrorBorderClass(errorTone)
    : 'border-[#e5e5e5] focus:border-[#a1a1aa]';

  return (
    <div className={`w-full ${containerClassName}`}>
      <div className="relative">
        {leftAdornment && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52525b] z-10 flex items-center">
            {leftAdornment}
          </span>
        )}
        <input
          ref={inputRef}
          id={resolvedId}
          type={inputType}
          value={value}
          placeholder=" "
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onChange={(e) => onValueChange(e.target.value)}
          className={`vb-floating-input peer w-full h-[46px] ${paddingLeft} ${paddingRight} ${inputBgClassName} border rounded-[4px] text-sm text-[#3f3f3f] focus:outline-none transition-colors ${
            isDateEmpty ? 'vb-floating-date-empty' : ''
          } ${borderClass} ${className}`}
          {...inputRest}
        />
        <label
          htmlFor={resolvedId}
          className={`pointer-events-none absolute transition-all duration-200 ${
            isFloating
              ? `-top-2 left-3 ${notchClassName} px-1 text-[10px] font-semibold uppercase tracking-wider text-[#52525b]`
              : `top-1/2 -translate-y-1/2 ${leftAdornment ? 'left-9' : 'left-3'} px-1 text-sm text-[#52525b]`
          }`}
        >
          {label}
        </label>
        {rightAdornment && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#52525b] flex items-center">
            {rightAdornment}
          </span>
        )}
      </div>
      {error && <p className={`text-xs mt-1 ${getErrorTextClass(errorTone)}`}>{error}</p>}
    </div>
  );
}

/**
 * Unified floating-label select field matching the design-vb specification.
 */
export function FloatingSelect({
  id,
  label,
  floatingLabel,
  value,
  onValueChange,
  error,
  errorTone = 'red',
  notchClassName = 'bg-white',
  selectBgClassName = 'bg-white',
  containerClassName = '',
  className = '',
  onFocus,
  onBlur,
  children,
  ...rest
}: FloatingSelectProps) {
  const autoId = useId();
  const resolvedId = id ?? autoId;
  const [, setIsFocused] = useState(false);

  const borderClass = error
    ? getErrorBorderClass(errorTone)
    : 'border-[#e5e5e5] focus:border-[#a1a1aa]';

  return (
    <div className={`w-full ${containerClassName}`}>
      <div className="relative">
        <select
          id={resolvedId}
          value={value}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onChange={(e) => onValueChange(e.target.value)}
          aria-label={floatingLabel ?? label}
          className={`w-full h-[46px] pl-4 pr-10 ${selectBgClassName} border rounded-[4px] text-sm appearance-none focus:outline-none transition-colors cursor-pointer ${
            value ? 'text-[#3f3f3f]' : 'text-[#52525b]'
          } ${borderClass} ${className}`}
          {...rest}
        >
          {children}
        </select>
        {Boolean(value) && (
          <span
            className={`pointer-events-none absolute -top-2 left-3 ${notchClassName} px-1 text-[10px] font-semibold uppercase tracking-wider text-[#52525b]`}
          >
            {floatingLabel ?? label}
          </span>
        )}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#52525b]"
        />
      </div>
      {error && <p className={`text-xs mt-1 ${getErrorTextClass(errorTone)}`}>{error}</p>}
    </div>
  );
}

/**
 * Unified floating-placeholder textarea matching the design-vb specification.
 */
export function FloatingTextarea({
  id,
  label,
  value,
  onValueChange,
  error,
  errorTone = 'red',
  notchClassName = 'bg-white',
  textareaBgClassName = 'bg-white',
  containerClassName = '',
  className = '',
  onFocus,
  onBlur,
  ...rest
}: FloatingTextareaProps) {
  const autoId = useId();
  const resolvedId = id ?? autoId;
  const [isFocused, setIsFocused] = useState(false);

  const isFloating = isFocused || value.length > 0;
  const borderClass = error
    ? getErrorBorderClass(errorTone)
    : 'border-[#e5e5e5] focus:border-[#a1a1aa]';

  return (
    <div className={`w-full ${containerClassName}`}>
      <div className="relative">
        <textarea
          id={resolvedId}
          value={value}
          placeholder=" "
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onChange={(e) => onValueChange(e.target.value)}
          className={`vb-floating-input peer w-full min-h-[116px] px-4 py-3.5 ${textareaBgClassName} border rounded-[4px] text-sm text-[#3f3f3f] focus:outline-none transition-colors resize-y ${borderClass} ${className}`}
          {...rest}
        />
        <label
          htmlFor={resolvedId}
          className={`pointer-events-none absolute left-3 transition-all duration-200 ${
            isFloating
              ? `-top-2 ${notchClassName} px-1 text-[10px] font-semibold uppercase tracking-wider text-[#52525b]`
              : 'top-3.5 px-1 text-sm text-[#52525b]'
          }`}
        >
          {label}
        </label>
      </div>
      {error && <p className={`text-xs mt-1 ${getErrorTextClass(errorTone)}`}>{error}</p>}
    </div>
  );
}
