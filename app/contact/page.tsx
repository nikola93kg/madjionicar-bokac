import Image from 'next/image';
import ContactForm from '@/components/forms/ContactForm';
import { SITE_CONFIG } from '@/lib/constants';

export default function ContactPage() {
  return (
    <div
      className="min-h-screen parallax-section pt-16 lg:pt-24 pb-16"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9)), url('/img/bck1.jpg')",
      }}
    >

      <section className="container-app pt-8 sm:pt-12">
        <h1 className="text-center text-white text-3xl sm:text-4xl lg:text-5xl font-amatic">
          Rezervišite vašu predstavu
        </h1>

        <div className="border-animate">
          <span className="block text-center text-white font-hind text-sm leading-[25px]">
            magija bebo
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          {/* Contact Info Column */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-full max-w-[420px] aspect-[3/4] mb-8">
              <Image
                src="https://i.ibb.co/hMxz6CK/Whats-App-Image-2022-03-20-at-17-30-08.jpg"
                alt="Kontakt"
                fill
                className="object-cover rounded-lg opacity-80"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-white">
                <i className="fa fa-phone text-2xl text-red-600"></i>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-xl font-comfortaa hover:text-red-600 transition-colors no-underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center justify-center gap-3 text-white">
                <i className="fa fa-envelope text-2xl text-red-600"></i>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-lg font-comfortaa hover:text-red-600 transition-colors no-underline break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="w-full flex justify-center">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
