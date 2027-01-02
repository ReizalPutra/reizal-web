export const profile = {
  firstName: 'Reizal',
  lastName: 'Putra',
  fullName: 'Muhamad Reizal Putra Hidayat',
  brand: 'REIZAL.DEV',
  role: 'Full-Stack Software Engineer',
  location: 'Tangerang, Indonesia',
  focus: 'Web development',
  resume: undefined as string | undefined,
  contacts: [
    { label: 'Email', href: 'mailto:mohreizal27@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/reizalputra' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/reizalputra/' },
  ],
  experience: [
    {
      role: 'Web Developer',
      organization: 'PT BPR Sehat Sejahtera',
      period: 'Mar – Sep 2026',
      description: 'I built the bank’s public website, headless CMS and online credit application system. I designed the REST API and database schema, configured Linux servers and automated releases with GitHub Actions. I also wrote tests and documentation for handover.',
    },
  ],
  skills: [
    ['Backend', 'PHP · Laravel · Node.js · Express · NestJS · Python'],
    ['Frontend', 'JavaScript · React · Next.js · SvelteKit · Tailwind CSS'],
    ['Data', 'PostgreSQL · MySQL · SQL · Relational schema design'],
    ['DevOps', 'Linux · Docker · Git · GitHub Actions · Google Cloud Build'],
  ],
};
