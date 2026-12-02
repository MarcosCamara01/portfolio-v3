import type { Metadata } from 'next';
import { PageHeading } from '@/components/common/page-heading';
import { JsonLd } from '@/components/common/json-ld';
import { ArrowUpRight, GitHub } from '@/components/common/icons';
import { H2 } from '@/components/mdx/headings';
import { P } from '@/components/mdx/p';
import { A } from '@/components/mdx/a';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_URL, X_HANDLE, X_URL } from '@/lib/site';

const DESCRIPTION =
  'Reach Marcos Cámara by email, LinkedIn, X, or GitHub for full-stack engineering roles, technical discussions, or open-source work.';

export const metadata: Metadata = {
  title: 'Contact',
  description: DESCRIPTION,
};

// The same buttons as the home project block: one inverted primary, text secondaries.
const FILL = 'btn-fill press inline-flex items-center gap-2.5 bg-inv px-4 py-3.5 text-inv-ink';
const LINE = 'btn-line press inline-flex items-center gap-2 px-3 py-3.5';

export default function ContactPage() {
  return (
    <section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': `${SITE_URL}/contact#webpage`,
              url: `${SITE_URL}/contact`,
              name: 'Contact Marcos Cámara',
              description: DESCRIPTION,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              mainEntity: { '@id': `${SITE_URL}/#person` },
              inLanguage: 'en',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
              ],
            },
          ],
        }}
      />

      <PageHeading title="Contact">
        Direct channels for hiring, technical discussions, and open-source work.
      </PageHeading>

      <div className="mt-4">
        <H2>1. Hiring and roles</H2>
        <P>
          For full-stack, Next.js, or AI engineering roles, message me on LinkedIn or send me an
          email.
        </P>
        <div className="label mt-5 flex flex-wrap gap-2">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={FILL}>
            <span>Message me on LinkedIn</span>
            <ArrowUpRight className="btn-arrow" />
          </a>
          {/* Shown in full and lowercase, so it can be copied when no mail app is set up. */}
          <a href={`mailto:${EMAIL}`} className={LINE}>
            <span className="normal-case [overflow-wrap:anywhere]">{EMAIL}</span>
          </a>
        </div>

        <H2>2. Technical discussions</H2>
        <P>
          For feedback on an article or questions about AI agents and Next.js, write to me on X.
        </P>
        <div className="label mt-3 flex flex-wrap gap-2">
          <a href={X_URL} target="_blank" rel="noopener noreferrer" className={LINE}>
            <span>X · {X_HANDLE}</span>
            <ArrowUpRight />
          </a>
        </div>

        <H2>3. Open source</H2>
        <P>Open an issue or pull request on GitHub.</P>
        <div className="label mt-3 flex flex-wrap gap-2">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={LINE}>
            <GitHub />
            <span>MarcosCamara01</span>
          </a>
        </div>

        <P className="mt-16 text-sub">
          Back to the <A href="/">home page</A>, or read the <A href="/blog">blog</A>.
        </P>
      </div>
    </section>
  );
}
