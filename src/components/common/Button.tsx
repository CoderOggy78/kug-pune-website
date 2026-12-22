import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  target,
  rel,
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-[color,background-color,border-color,box-shadow,transform] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#4f5d90]/40 disabled:opacity-50 select-none';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 h-9 gap-1.5',
    md: 'text-sm px-5 py-2.5 h-11 gap-2',
    lg: 'text-sm sm:text-base px-7 py-3.5 h-12 gap-2.5 shadow-sm',
  };

  const variantStyles = {
    primary: 'bg-[#222324] text-[#f9f9f5] hover:bg-black transition-transform hover:-translate-y-0.5 shadow-sm',
    secondary: 'bg-[#FFFFFF] text-[#222324] border border-black/[0.09] hover:bg-[#ecebe5] transition-transform hover:-translate-y-0.5 shadow-sm',
    outline: 'bg-transparent text-[#222324] border border-black/[0.15] hover:bg-black/[0.04]',
    ghost: 'text-[#626367] hover:text-[#222324] hover:bg-black/[0.04]',
    accent: 'bg-[#4f5d90] text-white hover:bg-[#6C3EF8] shadow-sm',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        target={target || '_blank'}
        rel={rel || 'noopener noreferrer'}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};
