import { SectionTitle } from './section-title';

const JOBS = [
  {
    when: '2024 — Now',
    company: { name: 'Togga', url: 'https://togga.com' },
    role: 'Full-stack engineer',
    description:
      'Workspace for law firms, in beta. Building the legal AI chat, the Three.js canvas, and the billing flow.',
  },
  {
    when: '2023 — 2024',
    company: null,
    role: 'Independent full-stack engineer',
    description:
      'Designed, built, and shipped full-stack web applications end to end for external clients.',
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
