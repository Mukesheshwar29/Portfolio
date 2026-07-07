import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export function Badge({ className = '', variant = 'outline', ...props }: BadgeProps) {
  const baseStyles = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none';
  
  let variantStyles = '';
  switch (variant) {
    case 'primary':
      variantStyles = 'border border-transparent bg-primary text-primary-foreground hover:bg-primary/80';
      break;
    case 'secondary':
      variantStyles = 'border border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80';
      break;
    case 'outline':
      variantStyles = 'border border-border text-foreground hover:bg-secondary';
      break;
  }

  return (
    <div className={`${baseStyles} ${variantStyles} ${className}`} {...props} />
  );
}
