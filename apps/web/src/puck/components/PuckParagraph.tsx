import React from 'react';

export interface PuckParagraphProps {
  text: string;
}

export function PuckParagraph({ 
  text = "Your paragraph text here." 
}: PuckParagraphProps) {
  return (
    <p className="leading-7 [&:not(:first-child)]:mt-6 mb-4 text-foreground">
      {text}
    </p>
  );
};
