import React from "react";

interface MetadataRowProps {
  label: string;
  value: string;
  className?: string;
}

export default function MetadataRow({ label, value, className = "" }: MetadataRowProps) {
  return (
    <p className={`text-[10px] text-white/50 truncate max-w-[270px] ${className}`}>
      <strong>{label}: </strong>
      {value}
    </p>
  );
}