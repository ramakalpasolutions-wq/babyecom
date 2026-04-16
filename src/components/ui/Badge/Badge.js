// src/components/ui/Badge/Badge.js
/**
 * Badge Component
 * Small status/label badge
 */

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
}) {
  const variants = {
    default: 'bg-gray-100 text-gray-700',
    primary: 'bg-[#FF6B9D] text-white',
    secondary: 'bg-[#6C5CE7] text-white',
    success: 'bg-[#00D2A0] text-white',
    warning: 'bg-[#FECA57] text-gray-800',
    danger: 'bg-[#FF6B6B] text-white',
    new: 'bg-[#00D2A0] text-white',
    sale: 'bg-[#FF6B6B] text-white',
    bestseller: 'bg-[#FECA57] text-gray-800',
    outline: 'bg-transparent border border-gray-300 text-gray-600',
  };

  const sizes = {
    xs: 'text-[9px] px-1.5 py-0.5',
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1',
  };

  return (
    <span
      className={`
        inline-flex items-center font-bold rounded-md leading-none
        ${variants[variant] || variants.default}
        ${sizes[size] || sizes.sm}
        ${className}
      `}
    >
      {children}
    </span>
  );
}