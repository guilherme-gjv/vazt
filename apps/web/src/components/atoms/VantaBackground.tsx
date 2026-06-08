'use client';

import React, { useEffect, useRef, useState } from 'react';

// Declaramos a interface para o TypeScript parar de reclamar do window.VANTA
declare global {
  interface Window {
    THREE: any;
    VANTA: {
      NET: (options: any) => any;
    };
  }
}

export default function VantaBackground() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    const loadScripts = async () => {
      // 1. Carrega Three.js se não existir
      if (!window.THREE) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src =
            'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js';
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      // 2. Carrega Vanta.js se não existir
      if (!window.VANTA) {
        await new Promise((resolve) => {
          const vantaScript = document.createElement('script');
          vantaScript.src =
            'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js';
          vantaScript.onload = resolve;
          document.head.appendChild(vantaScript);
        });
      }

      // Inicializa o efeito
      if (!vantaEffect && vantaRef.current && window.VANTA) {
        const effect = window.VANTA.NET({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 650.0,
          minWidth: 650.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0xf97316,
          backgroundColor: 0xffffff,
          maxDistance: 23.0,
          spacing: 18.0,
          points: 12.0,
        });
        setVantaEffect(effect);
      }
    };

    loadScripts();

    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]);

  return (
    <div
      ref={vantaRef}
      className="absolute inset-0 z-0 w-full h-full opacity-40 pointer-events-none"
    />
  );
}
