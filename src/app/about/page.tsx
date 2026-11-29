import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeading } from '@/components/common/page-heading';
import { JsonLd } from '@/components/common/json-ld';
import { H2 } from '@/components/mdx/headings';
import { P } from '@/components/mdx/p';
import { UL, Li } from '@/components/mdx/lists';
import { A } from '@/components/mdx/a';
import { GITHUB_URL, LINKEDIN_URL, SITE_URL, X_URL } from '@/lib/site';

const DESCRIPTION =
  'About Marcos Cámara — full-stack developer at Togga building Next.js applications, legal AI tools, and open-source software.';

export const metadata: Metadata = {
  title: 'About',
  description: DESCRIPTION,
};

// Set in the same type as an article body (the MDX elements), like /privacy.
export default function AboutPage() {
  return (
    <section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              '@id': `${SITE_URL}/about#webpage`,
              url: `${SITE_URL}/about`,
              name: 'About Marcos Cámara',
              description: DESCRIPTION,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              mainEntity: { '@id': `${SITE_URL}/#person` },
              inLanguage: 'en',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
              ],
            },
          ],
        }}
      />

      <PageHeading title="About">
        I&apos;m Marcos Cámara, a full-stack developer at Togga. I build products end to end and
        write about AI agents, the models behind them and Next.js.
      </PageHeading>

      <Image
        src="/images/personal/marcos.webp"
        width={851}
        height={1002}
        sizes="(min-width: 768px) 240px, 200px"
        preload
        alt="Marcos Cámara, full-stack developer"
        className="mt-8 h-auto w-[200px] md:w-[240px]"
      />

      <div className="mt-4">
        <H2>1. What I do</H2>
        <P>
          Since 2024 I&apos;ve been a full-stack developer at <A href="https://togga.com">Togga</A>,
          a workspace for law firms, now in beta. I work across the whole product, from the legal AI
          chat to the three.js canvas and payments.
        </P>
        <P>
          Before that, from 2023 to 2024, I worked as a freelance developer, building complete
          products for different clients.
        </P>

        <H2>2. Technical focus</H2>
        <P>The tools I reach for and the problems I spend most of my time on:</P>
        <UL>
          <Li>Next.js, React and TypeScript</Li>
          <Li>AI agents and multi-model workflows</Li>
          <Li>Web performance</Li>
          <Li>Supabase, Drizzle and Better Auth</Li>
          <Li>Stripe payments</Li>
        </UL>

        <H2>3. Open source and writing</H2>
        <UL>
          <Li>
            <strong>Ecommerce Template</strong>: an open-source Next.js 16 storefront with Stripe
            Checkout and an admin catalog kept in sync with Stripe, at 232+ GitHub stars.{' '}
            <A href="https://ecommerce-template-mpc.vercel.app">Live demo</A> ·{' '}
            <A href="https://github.com/MarcosCamara01/ecommerce-template">Source code</A>
          </Li>
          <Li>
            <strong>Atrium</strong> (formerly Reprokit), built on Vercel&apos;s eve framework.{' '}
            <A href="https://github.com/MarcosCamara01/atrium">Source code</A>
          </Li>
          <Li>
            <A href="/blog">The blog</A>, where I check AI launches against their docs and
            benchmarks, and write about Next.js performance and workflows.
          </Li>
        </UL>

        <H2>4. Get in touch</H2>
        <P>
          The <A href="/contact">contact page</A> says which channel fits what. In short:
        </P>
        <UL>
          <Li>
            <A href={LINKEDIN_URL}>LinkedIn</A> for roles and hiring
          </Li>
          <Li>
            <A href={X_URL}>X</A> for feedback on a post or a technical conversation
          </Li>
          <Li>
            <A href={GITHUB_URL}>GitHub</A> for issues and code
          </Li>
        </UL>
      </div>
    </section>
  );
}
