import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer';
    
    let variantStyles = '';
    switch (variant) {
      case 'primary':
        variantStyles = 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90';
        break;
      case 'outline':
        variantStyles = 'border border-border bg-background text-foreground hover:bg-secondary hover:text-secondary-foreground';
        break;
      case 'secondary':
        variantStyles = 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80';
        break;
      case 'ghost':
        variantStyles = 'hover:bg-secondary hover:text-secondary-foreground';
        break;
      case 'link':
        variantStyles = 'text-primary underline-offset-4 hover:underline';
        break;
    }

    let sizeStyles = '';
    switch (size) {
      case 'sm':
        sizeStyles = 'h-8 px-3 text-xs';
        break;
      case 'md':
        sizeStyles = 'h-10 px-4 py-2 text-sm';
        break;
      case 'lg':
        sizeStyles = 'h-11 px-8 text-base';
        break;
      case 'icon':
        sizeStyles = 'h-9 w-9';
        break;
    }

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
