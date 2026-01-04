import React from 'react';
import './card.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'elevated' | 'outlined' | 'filled';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'elevated',
  onClick,
}) => {
  const baseClass = 'mp-card';
  const classes = [
    baseClass,
    `${baseClass}--${variant}`,
    onClick && `${baseClass}--clickable`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
};

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  avatar?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  avatar,
  action,
  className = '',
}) => {
  const baseClass = 'mp-card__header';
  const classes = [baseClass, className].join(' ');

  return (
    <div className={classes}>
      {avatar && <div className={`${baseClass}__avatar`}>{avatar}</div>}
      <div className={`${baseClass}__content`}>
        <h3 className={`${baseClass}__title`}>{title}</h3>
        {subtitle && <p className={`${baseClass}__subtitle`}>{subtitle}</p>}
      </div>
      {action && <div className={`${baseClass}__action`}>{action}</div>}
    </div>
  );
};

interface CardMediaProps {
  src: string;
  alt: string;
  className?: string;
}

export const CardMedia: React.FC<CardMediaProps> = ({
  src,
  alt,
  className = '',
}) => {
  const baseClass = 'mp-card__media';
  const classes = [baseClass, className].join(' ');

  return (
    <div className={classes}>
      <img src={src} alt={alt} className={`${baseClass}__image`} />
    </div>
  );
};

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className = '',
}) => {
  const baseClass = 'mp-card__content';
  const classes = [baseClass, className].join(' ');

  return <div className={classes}>{children}</div>;
};

interface CardActionsProps {
  children: React.ReactNode;
  className?: string;
}

export const CardActions: React.FC<CardActionsProps> = ({
  children,
  className = '',
}) => {
  const baseClass = 'mp-card__actions';
  const classes = [baseClass, className].join(' ');

  return <div className={classes}>{children}</div>;
};
