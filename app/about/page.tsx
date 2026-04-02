'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { BIOGRAPHY_TEXT } from '@/lib/constants';

export default function AboutPage() {
  useEffect(() => {
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches ?? false;
    if (!isFinePointer) return;

    // Spotlight effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const light = document.querySelector('.spotlight') as HTMLElement;
      if (light) {
        const x = e.pageX;
        const y = e.pageY;
        light.style.background = `radial-gradient(circle at ${x}px ${y}px, transparent, #000 38%)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-black pt-16 lg:pt-24 pb-16">
      <div className="spotlight"></div>

      <div className="container-app">
        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl pt-6">
          Biografija
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex items-center">
            <p className="text-left text-white text-base sm:text-lg lg:text-xl font-light z-[5] font-comfortaa whitespace-pre-line leading-relaxed">
              {BIOGRAPHY_TEXT}
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-[650px] aspect-[13/15]">
              <Image
                src="/img/1.1.png"
                alt="Mađioničar Bojan"
                fill
                className="object-scale-down opacity-80 z-[1] shadow-drop"
                sizes="(max-width: 768px) 90vw, 650px"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
