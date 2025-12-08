import React, { InputHTMLAttributes } from 'react';
import './input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = false,
  startAdornment,
  endAdornment,
  className = '',
 ...props
}) => {
  const baseClass = 'mp-input';
  const hasAdornments = !!(startAdornment || endAdornment);
  
  const wrapperClasses = [
    `${baseClass}__wrapper`,
    fullWidth && `${baseClass}__wrapper--full-width`,
    error && `${baseClass}__wrapper--error`,
    className
  ].filter(Boolean).join(' ');

  const inputClasses = [
    baseClass,
    hasAdornments && `${baseClass}--with-adornments`
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label className={`${baseClass}__label`}>
          {label}
        </label>
      )}
      <div className={`${baseClass}__container`}>
        {startAdornment && (
          <div className={`${baseClass}__adornment ${baseClass}__adornment--start`}>
            {startAdornment}
          </div>
        )}
        <input
          className={inputClasses}
          {...props}
        />
        {endAdornment && (
          <div className={`${baseClass}__adornment ${baseClass}__adornment--end`}>
            {endAdornment}
          </div>
        )}
      </div>
      {error ? (
        <div className={`${baseClass}__error`}>
          {error}
        </div>
      ) : helperText ? (
        <div className={`${baseClass}__helper`}>
          {helperText}
        </div>
      ) : null}
    </div>
  );
};