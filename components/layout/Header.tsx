'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname() || '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }

    return () => {
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    // Close menu when navigating
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <div
        className={`hidden lg:block fixed top-0 left-0 w-full z-20 transition-all duration-600 ${
          isScrolled ? 'navbar-sticky' : ''
        }`}
      >
        <nav
          className={`h-[70px] flex items-center container-app transition-all duration-600 pt-2.5 ${
            isScrolled ? 'py-[5px]' : ''
          }`}
        >
          <ul className="flex-1 text-left flex justify-start space-x-[60px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="list-none">
                <Link
                  href={link.href}
                  className={`no-underline text-lg uppercase transition-all duration-300 ${
                    isScrolled ? 'text-black' : 'text-white'
                  } ${isActivePath(link.href) ? 'font-bold' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          <h3
            className={`brand-logo bg-red-600 text-white uppercase font-hind text-[22px] px-[5px] rounded-md cursor-pointer transition-all duration-400 ${
              isScrolled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {SITE_CONFIG.tagline}
          </h3>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-gradient-dark z-[100]">
        <Link
          href="/"
          className="block py-4 px-4 text-white no-underline"
          onClick={closeMobileMenu}
        >
          <span className="bg-red-600 text-white uppercase font-hind text-base font-bold py-[5px] px-[5px] rounded-md">
            {SITE_CONFIG.tagline}
          </span>
        </Link>

        <div
          className={`mobile-menu-links ${isMobileMenuOpen ? 'show' : ''}`}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigacija"
          onClick={closeMobileMenu}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-white no-underline transition-all duration-400 hover:text-red-600 ${
                isActivePath(link.href) ? 'text-red-600 font-bold' : ''
              }`}
              onClick={closeMobileMenu}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={toggleMobileMenu}
          className="absolute right-4 top-4 z-[300] text-white text-[28px] py-2.5 px-[15px] bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <i className={`fa ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} transition-transform duration-300`}></i>
        </button>
      </div>
    </>
  );
}
