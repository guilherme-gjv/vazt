import React from 'react';

export interface PuckQuoteProps {
  text: string;
  author?: string;
}

export function PuckQuote({ 
  text = "Insert quote here.", 
  author = "" 
}: PuckQuoteProps) {
  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic text-muted-foreground my-4">
      {text}
      {author && (
        <footer className="mt-2 text-sm font-semibold not-italic">
          — {author}
        </footer>
      )}
    </blockquote>
  );
};
