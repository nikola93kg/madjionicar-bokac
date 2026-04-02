import Link from 'next/link';
import Button from './Button';
import Reveal from './Reveal';
import { CONTACT_BANNER_SUBTEXT, CONTACT_BANNER_TEXT } from '@/lib/constants';

export default function ContactBanner() {
  return (
    <section className="animate-gradient bg-gradient-dark bg-400">
      <div className="container-app py-16 sm:py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto flex max-w-[900px] flex-col items-center text-center gap-8">
            <h1 className="font-amatic text-white text-3xl sm:text-4xl lg:text-5xl">
              {CONTACT_BANNER_TEXT}
            </h1>

            <p className="font-comfortaa text-white text-sm leading-6 sm:text-base sm:leading-7 max-w-[720px]">
              {CONTACT_BANNER_SUBTEXT}
            </p>

            <Link href="/contact">
              <Button variant="cta">Pošalji upit</Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
