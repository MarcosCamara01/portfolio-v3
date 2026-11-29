import type { Metadata } from 'next';
import { PageHeading } from '@/components/common/page-heading';
import { JsonLd } from '@/components/common/json-ld';
import { ArrowUpRight, GitHub } from '@/components/common/icons';
import { H2 } from '@/components/mdx/headings';
import { P } from '@/components/mdx/p';
import { A } from '@/components/mdx/a';
import { GITHUB_URL, LINKEDIN_URL, SITE_URL, X_HANDLE, X_URL } from '@/lib/site';

const DESCRIPTION =
  'Reach Marcos Cámara via LinkedIn, X, or GitHub for full-stack engineering roles, technical discussions, or open-source work.';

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
        Three ways to reach me, each for a different kind of message.
      </PageHeading>

      <div className="mt-4">
        <H2>1. Roles and hiring</H2>
        <P>
          Recruiters, hiring managers and anyone with a full-stack role in mind: send me a message
          on LinkedIn.
        </P>
        <div className="label mt-5 flex flex-wrap gap-2">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={FILL}>
            <span>Message me on LinkedIn</span>
            <ArrowUpRight className="btn-arrow" />
          </a>
        </div>

        <H2>2. Posts and ideas</H2>
        <P>
          Found something wrong or out of date in a post, or want to talk about AI agents, models or
          Next.js? Write to me on X.
        </P>
        <div className="label mt-3 flex flex-wrap gap-2">
          <a href={X_URL} target="_blank" rel="noopener noreferrer" className={LINE}>
            <span>X · {X_HANDLE}</span>
            <ArrowUpRight />
          </a>
        </div>

        <H2>3. Code</H2>
        <P>Issues and pull requests on my open-source projects go on GitHub.</P>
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
