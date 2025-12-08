import React from 'react';
import './badge.css';

interface BadgeProps {
  children: React.ReactNode;
 variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  size?: 'small' | 'medium' | 'large';
  dot?: boolean;
  count?: number;
  maxCount?: number;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  dot = false,
  count,
  maxCount = 99,
  className = ''
}) => {
 const baseClass = 'mp-badge';
  const hasCount = count !== undefined && count >= 0;
  const displayCount = hasCount ? (count > maxCount ? `${maxCount}+` : count) : 0;
  
  const badgeClasses = [
    baseClass,
    `${baseClass}--${variant}`,
    `${baseClass}--${size}`,
    dot && `${baseClass}--dot`,
    hasCount && `${baseClass}--count`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={baseClass}>
      {children}
      {hasCount || dot ? (
        <span className={badgeClasses}>
          {!dot && displayCount}
        </span>
      ) : null}
    </div>
  );
};