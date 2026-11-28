import React from "react";

interface ImageThumbnailProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function ImageThumbnail({ src, alt, className = "", style }: ImageThumbnailProps) {
  return (
    <img
      src={src || "/images/assets/Tempotify_logo.png"}
      alt={alt}
      className={`w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0 ${className}`}
      style={{ maxWidth: "unset", ...style }}
    />
  );
}