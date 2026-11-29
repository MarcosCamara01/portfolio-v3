import { SectionTitle } from './section-title';

const JOBS = [
  {
    when: '2024 — Now',
    company: { name: 'Togga', url: 'https://togga.com' },
    role: 'Full-stack developer',
    description:
      'Togga is a workspace for law firms, now in beta. I work across the whole product, from the legal AI chat to the three.js canvas and payments.',
  },
  {
    when: '2023 — 2024',
    company: null,
    role: 'Freelance developer',
    description: 'Built complete products for different clients.',
  },
];

export function Experience() {
  return (
    <section>
      <SectionTitle>Work</SectionTitle>
      <ul data-reveal="list">
        {JOBS.map((job) => (
          <li
            key={job.when}
            className="flex flex-col gap-1 border-t border-soft py-3.5 md:grid md:grid-cols-[120px_minmax(0,1fr)] md:items-baseline md:gap-4 md:py-4"
          >
            <span className="label md:text-[15px] md:normal-case md:tracking-normal">
              {job.when}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-lg font-bold md:text-xl">
                {job.company ? (
                  <>
                    <a
                      href={job.company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {job.company.name}
                    </a>
                    {' · '}
                  </>
                ) : null}
                {job.role}
              </span>
              <span className="text-[15px] leading-normal text-sub md:leading-[1.55]">
                {job.description}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
