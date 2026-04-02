import type { Metadata } from 'next';
import Script from 'next/script';
import HeroSection from '@/components/sections/HeroSection';
import ProgramsSection from '@/components/sections/ProgramsSection';
import PromoVideoSection from '@/components/sections/PromoVideoSection';
import ContactBanner from '@/components/ui/ContactBanner';
import FAQ from '@/components/ui/FAQ';
import { generateMetadata, generateOrganizationSchema, generateWebSiteSchema, renderJsonLd } from '@/lib/seo';
import { SITE_CONFIG, FAQ_ITEMS } from '@/lib/constants';

export const metadata: Metadata = generateMetadata({
  title: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  path: '/',
  keywords: 'mađioničar Bojan, magija, dečiji rođendani, korporativni događaji, promocije, TV emisije, Beograd, Srbija',
});

export default function HomePage() {
  return (
    <>
      {/* Structured Data */}
      <Script
        id="json-ld-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: renderJsonLd([
            generateOrganizationSchema(),
            generateWebSiteSchema(),
          ]),
        }}
      />

      <HeroSection />
      <ProgramsSection />
      <PromoVideoSection />
      <ContactBanner />
      
      {/* FAQ Section with Schema */}
      <section className="bg-gradient-dark">
        <FAQ items={FAQ_ITEMS} includeSchema={true} />
      </section>
    </>
  );
}
