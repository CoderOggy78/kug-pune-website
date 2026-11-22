import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'accent' | 'success' | 'warning' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
  withDot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
  withDot = false,
}) => {
  const variantStyles = {
    neutral: 'bg-[#ECE7E1] text-[#252122] border border-black/[0.08]',
    accent: 'bg-[#7F52FF]/10 text-[#7F52FF] border border-[#7F52FF]/20',
    success: 'bg-[#10B981]/10 text-[#047857] border border-[#10B981]/20',
    warning: 'bg-[#FF6E00]/10 text-[#C2410C] border border-[#FF6E00]/20',
    dark: 'bg-[#252122] text-[#F4F0EC] border border-black',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-3 py-1 rounded-full font-medium tracking-wide',
    md: 'text-xs px-3.5 py-1.5 rounded-full font-medium tracking-wide',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 transition-colors select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {withDot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80"></span>
      )}
      {children}
    </span>
  );
};
