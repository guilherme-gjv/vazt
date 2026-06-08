import React from 'react';

export interface PuckDividerProps {
  spacing: "small" | "medium" | "large";
}

export function PuckDivider({ 
  spacing = "medium" 
}: PuckDividerProps) {
  const marginClass = spacing === "small" ? "my-4" : spacing === "large" ? "my-12" : "my-8";

  return (
    <hr className={`${marginClass} border-border`} />
  );
};
