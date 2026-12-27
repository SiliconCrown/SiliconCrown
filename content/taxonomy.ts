import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'How machine learning and large language models actually work — training, inference, evaluation, and their real limits.' },
  { name: 'Programming', slug: 'programming', description: 'Languages, tools, and engineering practice: version control, testing, refactoring, and writing code that lasts.' },
  { name: 'Web Development', slug: 'web-development', description: 'Building for the browser and the server: APIs, performance, formats, frameworks, and the protocols underneath.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Encryption, authentication, and privacy explained from first principles, with practical steps to stay safe.' },
  { name: 'Data & Algorithms', slug: 'data-and-algorithms', description: 'Data structures, complexity, databases, and the mathematics that decides whether software scales.' },
  { name: 'Systems & Tools', slug: 'systems-and-tools', description: 'Operating systems, networks, hardware, and the everyday tools that make computing work.' },
];

export const authors = [
  { name: 'Editorial Team', slug: 'editorial-team', initials: 'ET' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
