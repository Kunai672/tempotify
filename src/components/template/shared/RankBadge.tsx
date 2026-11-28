import React from "react";

interface RankBadgeProps {
  rank: number;
  className?: string;
}

export default function RankBadge({ rank, className = "" }: RankBadgeProps) {
  const displayRank = rank < 10 ? `0${rank}` : `${rank}`;

  return (
    <span className={`font-mono text-xs font-bold text-[#1DB954]/80 w-5 text-right shrink-0 ${className}`}>
      {displayRank}
    </span>
  );
}