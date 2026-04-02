'use client';

import { useEffect, useRef, ReactNode } from 'react';

type TiltInstance = { destroy: () => void };
type TiltElement = HTMLDivElement & { vanillaTilt?: TiltInstance };

interface CardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
}

export default function Card({ children, className = '', enableTilt = true }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cardRef.current as TiltElement | null;
    if (!enableTilt || !element) return;

    // Dynamically import vanilla-tilt only on client side
    import('vanilla-tilt').then((VanillaTilt) => {
      VanillaTilt.default.init(element, {
        max: 25,
        speed: 400,
        glare: false,
        'max-glare': 0.5,
      });
    });

    return () => {
      const tiltInstance = element.vanillaTilt;
      if (tiltInstance) {
        tiltInstance.destroy();
      }
    };
  }, [enableTilt]);

  return (
    <div ref={cardRef} className={`card-tilt ${className}`}>
      {children}
    </div>
  );
}
