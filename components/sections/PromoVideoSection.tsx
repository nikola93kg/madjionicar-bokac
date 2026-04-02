'use client';

import VideoEmbed from '@/components/ui/VideoEmbed';
import Reveal from '@/components/ui/Reveal';
import { PROMO_VIDEO_ID } from '@/lib/constants';

export default function PromoVideoSection() {
  return (
    <section className="w-full parallax-section parallax-overlay">
      <style jsx>{`
        section {
          background-image: linear-gradient(
              180deg,
              rgba(0, 0, 0, 0.8),
              rgba(0, 0, 0, 0.9)
            ),
            url('/img/bck1.jpg');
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

      <div className="container-app py-16 sm:py-20">
        <div className="mx-auto max-w-[960px] text-white text-center">
          <Reveal>
            <h1 className="heading-section">Promo video</h1>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="magic-surface mt-10 shadow-glow rounded-lg overflow-hidden">
              <VideoEmbed
                videoId={PROMO_VIDEO_ID}
                title="Mađioničar Bojan - Promo Video"
                className="w-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
