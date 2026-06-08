import React from 'react';

export interface PuckHeadingProps {
  text: string;
  level: 'h1' | 'h2' | 'h3' | 'h4';
  alignment: 'left' | 'center' | 'right';
}

export function PuckHeading({
  text = 'Your Heading Here',
  level = 'h2',
  alignment = 'left',
}: PuckHeadingProps) {
  const Tag = level;
  const alignmentClass =
    alignment === 'center'
      ? 'text-center'
      : alignment === 'right'
        ? 'text-right'
        : 'text-left';

  const sizeClasses = {
    h1: 'text-4xl font-extrabold tracking-tight lg:text-5xl',
    h2: 'text-3xl font-semibold tracking-tight first:mt-0',
    h3: 'text-2xl font-semibold tracking-tight',
    h4: 'text-xl font-semibold tracking-tight',
  };

  return (
    <Tag className={`${sizeClasses[level]} ${alignmentClass} mb-4`}>{text}</Tag>
  );
}
