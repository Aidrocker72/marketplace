import React from 'react';
import './container.css';

interface ContainerProps {
 children: React.ReactNode;
  className?: string;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  fixed?: boolean;
  disableGutters?: boolean;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  maxWidth = 'lg',
  fixed = false,
  disableGutters = false,
}) => {
  const baseClass = 'mp-container';
  const classes = [
    baseClass,
    maxWidth !== false && `${baseClass}--max-width-${maxWidth}`,
    fixed && `${baseClass}--fixed`,
    disableGutters && `${baseClass}--disable-gutters`,
    className
  ].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
};