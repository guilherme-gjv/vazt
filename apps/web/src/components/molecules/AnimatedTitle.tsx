'use client';

import React, { useState, useEffect } from 'react';

interface AnimatedTitleProps {
  words: string[];
  intervalDuration?: number;
  fadeDuration?: number;
  baseText: string;
  className?: string;
}

export function AnimatedTitle({
  words,
  intervalDuration = 2500,
  fadeDuration = 500,
  baseText,
  className = '',
}: AnimatedTitleProps) {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setFade(true);
      }, fadeDuration);
    }, intervalDuration);

    return () => clearInterval(intervalId);
  }, [words.length, intervalDuration, fadeDuration]);

  return (
    <h1
      className={`text-left sm:text-center text-4xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6 animate-fade-in-up ${className}`}
    >
      <span>
        {baseText.split('\n').map((line, i) => (
          <React.Fragment key={`${i}-${line}`}>
            {line}
            {i < baseText.split('\n').length - 1 && <br />}
          </React.Fragment>
        ))}
      </span>
      <br />
      <span
        className={`text-left sm:text-center text-5xl md:text-5xl lg:text-7xl text-orange-500 transition-all duration-500 ease-in-out inline-block ${
          fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
        style={{ transitionDuration: `${fadeDuration}ms` }}
      >
        {words[index]}
      </span>
    </h1>
  );
}
