import React from 'react';

export interface PuckImageProps {
  src: string;
  alt: string;
  caption?: string;
}

export function PuckImage({ 
  src = "/placeholder.png", 
  alt = "Image", 
  caption = "" 
}: PuckImageProps) {
  return (
    <figure className="my-6">
      <img src={src} alt={alt} className="rounded-md border object-cover w-full h-auto" />
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
