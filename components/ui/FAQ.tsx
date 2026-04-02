'use client';

import { useState } from 'react';
import type { FAQItem } from '@/types';
import { generateFAQSchema, renderJsonLd } from '@/lib/seo';
import Reveal from '@/components/ui/Reveal';

interface FAQProps {
  items: FAQItem[];
  includeSchema?: boolean;
}

export default function FAQ({ items, includeSchema = true }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: renderJsonLd(generateFAQSchema(items)),
          }}
        />
      )}

      <Reveal>
        <div className="container-app py-16 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="heading-section mb-10 sm:mb-12">
              Često postavljana pitanja
            </h2>

            <div className="space-y-4">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={index}
                  className="rounded-lg overflow-hidden border border-white/10 bg-white/5 transition-colors duration-300 hover:bg-white/10"
                >
                  <button
                    id={buttonId}
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left px-5 py-5 sm:px-6 flex justify-between items-center gap-6 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <h3 className="font-amatic text-white pr-2 text-lg sm:text-xl lg:text-2xl">
                      {item.question}
                    </h3>
                    <span
                      className={`text-white/90 text-xl sm:text-2xl transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      ▼
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-6 sm:px-6 animate-fadeIn"
                    >
                      <p className="text-white font-comfortaa text-sm sm:text-base leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </Reveal>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
