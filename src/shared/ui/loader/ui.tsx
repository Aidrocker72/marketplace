import React from 'react';
import './loader.css';

interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'spinner' | 'dots' | 'bar';
  className?: string;
  loading?: boolean;
  children?: React.ReactNode;
}

export const Loader: React.FC<LoaderProps> = ({
  size = 'medium',
  variant = 'spinner',
  className = '',
  loading = true,
  children
}) => {
  if (!loading) {
    return <>{children}</>;
  }

 const baseClass = 'mp-loader';
  const classes = [
    baseClass,
    `${baseClass}--${variant}`,
    `${baseClass}--${size}`,
    className
  ].join(' ');

  return (
    <div className={classes}>
      <div className={`${baseClass}__element`}></div>
      {variant === 'dots' && (
        <>
          <div className={`${baseClass}__element`}></div>
          <div className={`${baseClass}__element`}></div>
        </>
      )}
    </div>
  );
};