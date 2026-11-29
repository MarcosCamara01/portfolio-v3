import type { Metadata } from 'next';
import { Hero } from '@/components/home/hero';
import { Experience } from '@/components/home/experience';
import { FeaturedProject } from '@/components/home/featured-project';
import { Writing } from '@/components/home/writing';
import { JsonLd } from '@/components/common/json-ld';
import { AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site';

// On Vercel the layout's './' resolves to /index for the root route. A page openGraph
// replaces the layout's instead of merging, so siteName is repeated.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/', siteName: SITE_NAME },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: 'Marcos Cámara',
              description:
                'Personal site and engineering blog of Marcos Cámara, full-stack developer working on Next.js applications and production AI agents.',
              inLanguage: 'en',
              publisher: { '@id': `${SITE_URL}/#person` },
            },
            {
              '@type': 'ProfilePage',
              '@id': `${SITE_URL}/#profilepage`,
              url: `${SITE_URL}/`,
              name: 'Marcos Cámara — Full-Stack Developer',
              isPartOf: { '@id': `${SITE_URL}/#website` },
              mainEntity: { '@id': `${SITE_URL}/#person` },
            },
            {
              ...AUTHOR,
              worksFor: { '@type': 'Organization', name: 'Togga', url: 'https://togga.com' },
            },
            {
              '@type': 'SoftwareSourceCode',
              name: 'Ecommerce Template',
              description:
                'An open-source Next.js 16 storefront with a catalog, cart and wishlist, Stripe Checkout priced on the server, and an admin catalog kept in sync with Stripe.',
              codeRepository: 'https://github.com/MarcosCamara01/ecommerce-template',
              url: 'https://ecommerce-template-mpc.vercel.app',
              programmingLanguage: ['TypeScript', 'Next.js'],
              author: { '@id': `${SITE_URL}/#person` },
            },
          ],
        }}
      />
      <Hero />
      <Experience />
      <FeaturedProject />
      <Writing />
    </>
  );
}
