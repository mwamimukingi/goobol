import { Star } from 'lucide-react';

/**
 * Reusable star-rating display (Amazon-style).
 *
 * @param {{ rating: number, reviews?: number, size?: number }} props
 */
export default function StarRating({ rating, reviews, size = 14 }) {
  return (
    <div className="flex items-center space-x-1 mt-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={`${star <= Math.round(rating) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'} `}
          />
        ))}
      </div>
      <span className="text-[#007185] text-xs hover:text-[#c45500] hover:underline cursor-pointer">
        {reviews ? reviews.toLocaleString() : 0}
      </span>
    </div>
  );
}
