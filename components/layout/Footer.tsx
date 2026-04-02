'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SOCIAL_LINKS, SITE_CONFIG, FOOTER_TEXT } from '@/lib/constants';
import { getCurrentYear } from '@/lib/utils';

export default function Footer() {
  const [year, setYear] = useState(getCurrentYear());

  useEffect(() => {
    setYear(getCurrentYear());
  }, []);

  return (
    <footer className="parallax-section bg-gradient-overlay pt-[90px] text-white">
      <style jsx>{`
        footer {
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
          min-height: 60%;
        }

        @media (max-width: 768px) {
          footer {
            background-attachment: scroll;
          }
        }
      `}</style>

      <div className="footer-content flex items-center justify-center flex-col text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal capitalize leading-tight">
          Zaprati me na društvenim mrežama
        </h1>
        <p className="max-w-[900px] mx-auto my-[30px] leading-6 sm:leading-7 text-sm sm:text-[0.95rem] font-comfortaa px-4">
          {FOOTER_TEXT}
        </p>

        <ul className="footer-socials">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <i className={social.icon}></i>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-bottom-divider">
        <div className="flex justify-center items-center flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-5">
          <p className="text-xs sm:text-sm text-white text-opacity-80 font-comfortaa m-0 normal-case relative sm:pr-5">
            &copy; <span id="year">{year}</span> {SITE_CONFIG.name}. Sva prava zadržana.
            <span className="absolute right-[-10px] text-white text-opacity-30 hidden sm:inline"> | </span>
          </p>
          <p className="text-xs sm:text-[13px] text-white text-opacity-80 font-comfortaa m-0 normal-case">
            Developed by{' '}
            <Link
              href="https://nmarkdesigns.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-red-600 font-semibold"
            >
              NMark Designs
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
