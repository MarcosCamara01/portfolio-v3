import type { Metadata } from 'next';
import { PageHeading } from '@/components/common/page-heading';
import { H2 } from '@/components/mdx/headings';
import { P } from '@/components/mdx/p';
import { UL, Li } from '@/components/mdx/lists';
import { A } from '@/components/mdx/a';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, X_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for marcoscamara.com — cookieless analytics and zero personal data tracking.',
};

// Set in the same type as an article body (the MDX elements), numbered H2s included.
export default function PrivacyPage() {
  return (
    <section>
      <PageHeading title="Privacy">
        This site counts visits and nothing else. No cookies, no ads, no tracking across sites, and
        no personal data.
      </PageHeading>

      <div className="mt-4">
        <H2>1. Analytics</H2>
        <P>
          I use <A href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</A>{' '}
          to see which pages get read. It is cookieless: it stores nothing on your device and does
          not follow you to other sites. Each visit is counted in aggregate, as a page view with the
          page, the referring site, the country and the browser and device type, and is never tied
          to who you are.
        </P>

        <H2>2. Cookies</H2>
        <P>
          The site sets no advertising, analytics or tracking cookies. The only thing it keeps in
          your browser is your light or dark theme choice, in local storage, and it never leaves
          your device.
        </P>

        <H2>3. Personal data</H2>
        <P>
          There are no accounts, forms, comments or newsletters here, so I collect no personal data.
          Nothing is sold or shared, because there is nothing to share.
        </P>

        <H2>4. Other sites</H2>
        <P>
          Some links lead to sites I don&apos;t run. Once you follow one, their own privacy policies
          apply:
        </P>
        <UL>
          <Li>
            <A href={GITHUB_URL}>GitHub</A>
          </Li>
          <Li>
            <A href={LINKEDIN_URL}>LinkedIn</A>
          </Li>
          <Li>
            <A href={X_URL}>X</A>
          </Li>
        </UL>
        <P>
          Articles with a video show its thumbnail from YouTube. The player itself only loads when
          you press play, from YouTube&apos;s privacy-enhanced domain, and Google&apos;s privacy
          policy applies to it.
        </P>

        <H2>5. Contact</H2>
        <P>
          Questions about any of this? Email me at <A href={`mailto:${EMAIL}`}>{EMAIL}</A>, or
          message me on <A href={X_URL}>X</A> or <A href={LINKEDIN_URL}>LinkedIn</A>.
        </P>
      </div>
    </section>
  );
}
