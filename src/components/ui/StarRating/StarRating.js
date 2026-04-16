// src/components/ui/StarRating/StarRating.js
'use client';

/**
 * StarRating Component
 * Display star rating with filled/empty states
 */

export default function StarRating({
  rating = 0,
  size = 'sm',
  showValue = false,
  className = '',
}) {
  const sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      <div className={`flex ${sizes[size] || sizes.sm}`}>
        {/* Full stars */}
        {Array.from({ length: fullStars }, (_, i) => (
          <span key={`full-${i}`} className="text-[#FECA57]">★</span>
        ))}
        {/* Half star */}
        {hasHalf && <span className="text-[#FECA57]">★</span>}
        {/* Empty stars */}
        {Array.from({ length: emptyStars }, (_, i) => (
          <span key={`empty-${i}`} className="text-gray-300">★</span>
        ))}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-gray-600 ml-1">{rating}</span>
      )}
    </div>
  );
}