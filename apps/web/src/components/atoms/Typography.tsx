import React from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps {
  level: "h1" | "h2" | "h3" | "h4" | "h5";
  children: React.ReactNode;
  className?: string;
}

export function Heading({ level, children, className }: HeadingProps) {
  const Tag = level;
  
  const baseClasses = {
    h1: "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl text-gray-900",
    h2: "scroll-m-20 text-2xl font-bold tracking-tight text-gray-900",
    h3: "scroll-m-20 text-xl font-semibold tracking-tight text-gray-800",
    h4: "scroll-m-20 text-lg font-semibold tracking-tight text-gray-800",
    h5: "scroll-m-20 text-base font-semibold tracking-tight text-gray-800",
  };

  return (
    <Tag className={cn(baseClasses[level], className)}>
      {children}
    </Tag>
  );
}

export function Paragraph({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("leading-relaxed [&:not(:first-child)]:mt-4 text-gray-700", className)}>
      {children}
    </p>
  );
}

export function Muted({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("text-xs text-gray-500 font-medium", className)}>
      {children}
    </span>
  );
}

export function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-lg text-gray-500 leading-relaxed font-medium", className)}>
      {children}
    </p>
  );
}
