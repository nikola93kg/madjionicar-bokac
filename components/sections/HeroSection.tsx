'use client';

import { useState } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { HERO_IMAGES, HERO_DESCRIPTION, SITE_CONFIG } from '@/lib/constants';
import { generateRandomNum } from '@/lib/utils';

export default function HeroSection() {
  const [backgroundImage, setBackgroundImage] = useState(HERO_IMAGES[3]); // Default to img/4.jpg

  const changeBackground = () => {
    const randomIndex = generateRandomNum(0, HERO_IMAGES.length);
    setBackgroundImage(HERO_IMAGES[randomIndex]);
  };

  return (
    <section
      className="w-full min-h-screen parallax-section parallax-overlay"
      id="head"
    >
      <style jsx>{`
        section {
          background-image: linear-gradient(
              180deg,
              rgba(0, 0, 0, 0.8),
              rgba(0, 0, 0, 0.9)
            ),
            url('https://images.unsplash.com/photo-1622466565619-abbf557817a9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1979&q=80');
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        @media (max-width: 768px) {
          section {
            background-attachment: scroll;
          }
        }
      `}</style>

      <div className="container-app flex min-h-screen flex-col items-center justify-center gap-10 py-16 sm:py-20 lg:flex-row lg:justify-between lg:gap-14">
        <div className="w-full text-center lg:max-w-[680px] lg:text-left">
          <h1 className="animate__animated animate__rubberBand text-hero-mobile sm:text-hero text-white cursor-pointer transition-all duration-400 text-shadow-glow">
            <span id="medzik">{SITE_CONFIG.name}</span>
          </h1>
          <p className="mt-5 font-comfortaa tracking-wide text-white text-base leading-6 sm:text-lg sm:leading-7 lg:text-xl lg:leading-8">
            {HERO_DESCRIPTION}
          </p>

          <div className="mt-8 flex justify-center lg:justify-start">
            <Link href="/contact">
              <Button>kontakt</Button>
            </Link>
          </div>
        </div>

        <div className="flex w-full justify-center lg:w-auto lg:justify-end">
          <div className="float-slow">
            <Card
              className="!p-0 overflow-hidden rounded-[10px] w-[280px] h-[340px] sm:w-[320px] sm:h-[390px] md:w-[360px] md:h-[430px] lg:w-[460px] lg:h-[520px] 2xl:w-[520px] 2xl:h-[600px]"
              enableTilt={false}
            >
              <div
                className="magic-surface w-full h-full bg-cover bg-center transition-all duration-800 rounded-[10px]"
                style={{
                  backgroundImage: `url('${backgroundImage}')`,
                }}
                onMouseEnter={changeBackground}
                role="img"
                aria-label="Mađioničar Bojan"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
