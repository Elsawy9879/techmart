import { Star } from "lucide-react";
import React from "react";

export const renderStars = (rating: number): React.ReactNode[] => {
  const stars: React.ReactNode[] = [];
  const clampedRating = Math.max(0, Math.min(5, rating)); 
  const fullStars = Math.floor(clampedRating);
  const hasHalfStar = clampedRating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <Star key={`full-${i}`} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
    );
  }

  if (hasHalfStar) {
    stars.push(
      <Star key="half" className="h-5 w-5 fill-yellow-400/50 text-yellow-400" />
    );
  }

  const emptyStars = 5 - Math.ceil(clampedRating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />);
  }

  return stars;
};
