import React from 'react';

interface AvatarProps {
  name: string;
  src?: string;
  role?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = 'md' }) => {
  const getInitials = (n: string) => {
    const parts = n.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-24 h-24 text-xl',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClasses[size]} rounded-xl object-cover border border-white/[0.08]`}
        onError={(e) => {
          // Fallback to initials if image fails
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  // Consistent pleasant gradient background derived from initials
  const initials = getInitials(name);
  const colorIndex = (name.charCodeAt(0) + (name.charCodeAt(1) || 0)) % 4;
  const gradientStyles = [
    'from-[#4f5d90]/20 to-[#C711E1]/20 text-[#C711E1]',
    'from-[#1F2937] to-[#111827] text-[#9CA3AF]',
    'from-[#4f5d90]/25 to-[#1F2937] text-[#4f5d90]',
    'from-[#FF6E00]/20 to-[#4f5d90]/20 text-[#FF6E00]',
  ][colorIndex];

  return (
    <div
      className={`${sizeClasses[size]} rounded-xl bg-gradient-to-br ${gradientStyles} border border-white/[0.08] flex items-center justify-center font-mono font-medium tracking-tight select-none shadow-inner`}
    >
      {initials}
    </div>
  );
};
