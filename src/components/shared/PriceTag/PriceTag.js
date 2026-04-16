/**
 * PriceTag Component
 * Displays sale price, original price, and discount badge
 */

import { formatPrice } from '@/lib/utils';

export default function PriceTag({
  price,
  originalPrice,
  discount,
  size = 'md', // sm | md | lg
  showBadge = true,
  className = '',
}) {
  const sizes = {
    sm: { price: 'text-sm', original: 'text-xs', badge: 'text-[9px] px-1.5 py-0.5' },
    md: { price: 'text-base', original: 'text-sm', badge: 'text-[10px] px-2 py-0.5' },
    lg: { price: 'text-xl', original: 'text-sm', badge: 'text-xs px-2.5 py-1' },
  };
  const s = sizes[size] || sizes.md;

  const discountPct = discount || (
    originalPrice && price && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0
  );

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      {/* Sale price */}
      <span className={`font-bold text-gray-900 ${s.price}`}>
        {formatPrice(price)}
      </span>

      {/* Original price */}
      {originalPrice && originalPrice > price && (
        <span className={`text-gray-400 line-through ${s.original}`}>
          {formatPrice(originalPrice)}
        </span>
      )}

      {/* Discount badge */}
      {showBadge && discountPct > 0 && (
        <span className={`bg-green-100 text-green-700 font-bold rounded-md leading-none ${s.badge}`}>
          {discountPct}% off
        </span>
      )}
    </div>
  );
}