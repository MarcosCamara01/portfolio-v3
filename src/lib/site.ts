export const SITE_URL = 'https://marcoscamara.com';
export const SITE_NAME = 'Marcos Cámara';

export const GITHUB_URL = 'https://github.com/MarcosCamara01';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/marcospenelascamara';
export const X_URL = 'https://x.com/marcoscamara01';
export const X_HANDLE = '@marcoscamara01';
export const EMAIL = 'marcospenelascamara@gmail.com';

// One Person node for the whole site: pages reference it by `@id`.
export const AUTHOR = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Marcos Penelas Cámara',
  alternateName: ['Marcos Cámara', 'MPC'],
  url: SITE_URL,
  image: `${SITE_URL}/images/personal/marcos.webp`,
  jobTitle: 'Full-stack engineer',
  description:
    'Full-stack engineer at Togga building legal AI workspaces, Next.js applications, and production AI agents.',
  knowsAbout: [
    'Next.js',
    'TypeScript',
    'React',
    'AI Agents',
    'Web Performance',
    'Stripe',
    'Supabase',
  ],
  sameAs: [GITHUB_URL, LINKEDIN_URL, X_URL],
};
