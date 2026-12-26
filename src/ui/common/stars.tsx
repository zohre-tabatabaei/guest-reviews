import { StarIcon } from "./icons";
import { formatRating } from "@/lib/format";

interface StarsProps {
  rating: number;
  size?: number;
  className?: string;
}

// Five outline stars with a coloured layer clipped to the rating, so 4.3 shows 4.3 stars.
// Screen readers get one sentence instead of five images.
export function Stars({ rating, size = 14, className = "" }: StarsProps) {
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));
  const row = (tone: string) => (
    <span className={`flex w-max gap-0.5 ${tone}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} size={size} />
      ))}
    </span>
  );

  return (
    <span role="img" aria-label={`امتیاز ${formatRating(rating)} از ۵`} className={`relative inline-flex ${className}`}>
      {row("text-star-empty")}
      <span className="absolute inset-y-0 right-0 overflow-hidden" style={{ width: `${percent}%` }}>
        {row("text-star")}
      </span>
    </span>
  );
}
