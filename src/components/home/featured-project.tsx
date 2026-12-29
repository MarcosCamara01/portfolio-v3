import type { ReactNode } from 'react';
import Image from 'next/image';
import { SectionTitle } from './section-title';
import { ArrowUpRight, GitHub } from '@/components/common/icons';
import { StarshipVideo } from './starship-video';
import { StarCount } from './star-count';
// Static import: hashed URL (cache busts on change), size and blur placeholder at build.
import screenshot from './ecommerce-template.webp';

type Project = {
  title: string;
  repo: string;
  demo: string;
  description: string;
  stack: string[];
  revalidate: number;
  fallbackStars?: number;
};

const STARSHIP: Project = {
  title: 'Starship 3D',
  repo: 'MarcosCamara01/starship-3d',
  demo: 'https://starship.marcoscamara.com',
  description:
    "Three.js generates a real-time 1:1 cutaway of SpaceX's Starship V3 with procedural geometry and no external 3D models. Inspect 24 parts in 9 languages, switch between cutaway, exploded and thermal views, or simulate hot-staging.",
  stack: ['Three.js', 'WebGL', 'TypeScript', 'React', 'Vite'],
  revalidate: 3600,
};

const ECOMMERCE: Project = {
  title: 'Ecommerce Template',
  repo: 'MarcosCamara01/ecommerce-template',
  demo: 'https://ecommerce-template-mpc.vercel.app',
  description:
    'An open-source Next.js 16 storefront with a catalog, cart and wishlist. Stripe Checkout prices orders on the server, and the admin catalog stays in sync with Stripe.',
  stack: ['Next.js', 'TypeScript', 'Supabase', 'Drizzle', 'Better Auth', 'Stripe'],
  revalidate: 60 * 60 * 24,
  fallbackStars: 232,
};

async function getStars({ repo, revalidate, fallbackStars }: Project) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      next: { revalidate },
    });
    if (!res.ok) return fallbackStars;
    const { stargazers_count: stars }: { stargazers_count?: number } = await res.json();
    return stars !== undefined && Number.isSafeInteger(stars) && stars >= 0 ? stars : fallbackStars;
  } catch {
    return fallbackStars;
  }
}

function ProjectArticle({
  project,
  stars,
  children,
}: {
  project: Project;
  stars?: number;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col first-of-type:pt-3">
      {children}
      <div className="flex flex-col gap-3 py-4 md:py-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-[30px] leading-[0.95] md:text-[40px]">{project.title}</h3>
          {stars !== undefined && <StarCount value={stars} />}
        </div>
        <p className="text-base leading-normal text-sub">{project.description}</p>
        <ul className="flex flex-wrap gap-x-1.5 text-xs font-bold uppercase tracking-[0.04em]">
          {project.stack.map((tech, i) => (
            <li key={tech} className="whitespace-nowrap">
              {tech}
              {i < project.stack.length - 1 ? <span aria-hidden> ·</span> : null}
            </li>
          ))}
        </ul>
      </div>

      <div className="label flex flex-wrap gap-2">
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-fill press inline-flex items-center gap-2.5 bg-inv px-4 py-3.5 text-inv-ink"
        >
          <span>Live demo</span>
          <ArrowUpRight className="btn-arrow" />
        </a>
        <a
          href={`https://github.com/${project.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-line press inline-flex items-center gap-2 px-3 py-3.5"
        >
          <GitHub />
          <span>Source code</span>
        </a>
      </div>
    </article>
  );
}

export async function FeaturedProject() {
  const [starshipStars, ecommerceStars] = await Promise.all([
    getStars(STARSHIP),
    getStars(ECOMMERCE),
  ]);

  return (
    <section>
      <SectionTitle>Projects</SectionTitle>
      <ProjectArticle
        project={STARSHIP}
        stars={starshipStars !== undefined && starshipStars > 10 ? starshipStars : undefined}
      >
        <StarshipVideo />
      </ProjectArticle>
      <hr className="my-8 md:my-10" />
      <ProjectArticle project={ECOMMERCE} stars={ecommerceStars}>
        <a
          href={ECOMMERCE.demo}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="media"
          aria-label="Open Ecommerce Template live demo"
          className="shot block overflow-hidden"
        >
          <Image
            src={screenshot}
            alt="Ecommerce Template storefront: dark header with search and a grid of clothing products"
            placeholder="blur"
            sizes="(min-width: 704px) 672px, 100vw"
            className="h-auto min-h-full w-full object-cover"
          />
        </a>
      </ProjectArticle>
    </section>
  );
}
