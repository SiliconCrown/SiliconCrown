import HowLargeLanguageModelsWork from './posts/how-large-language-models-work.mdx';
import PasskeysVsPasswords from './posts/passkeys-vs-passwords.mdx';
import HowDnsWorks from './posts/how-dns-works.mdx';
import BigONotationExplained from './posts/big-o-notation-explained.mdx';
import HowHttpsEncryptionWorks from './posts/how-https-encryption-works.mdx';
import SqlVsNosqlDatabases from './posts/sql-vs-nosql-databases.mdx';
import ImageFormats from './posts/image-formats-webp-avif-jpeg-png.mdx';
import CompressPdf from './posts/how-to-compress-pdf-without-losing-quality.mdx';
import GitBranchingStrategies from './posts/git-branching-strategies.mdx';
import HowCpusExecuteInstructions from './posts/how-cpus-execute-instructions.mdx';
import RestApiDesign from './posts/rest-api-design-best-practices.mdx';
import MachineLearningVsDeepLearning from './posts/machine-learning-vs-deep-learning.mdx';

export type Category =
  | 'Artificial Intelligence'
  | 'Programming'
  | 'Web Development'
  | 'Cybersecurity'
  | 'Data & Algorithms'
  | 'Systems & Tools';

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  /** Set when an article is meaningfully edited (YYYY-MM-DD). */
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  Content: React.ComponentType;
};

const author = 'Editorial Team';
const authorInitials = 'ET';

export const posts: Post[] = [
  {
    slug: 'how-large-language-models-work',
    tags: ['large language models', 'transformers', 'attention', 'tokens'],
    title: 'How Large Language Models Work: Tokens, Attention, and the Math of Prediction',
    description: 'Inside the transformer: how text becomes tokens, how attention mixes meaning, and why predicting the next token produces such capable systems.',
    category: 'Artificial Intelligence', date: '2026-12-27', readTime: 11, author,
    authorInitials, image: '/images/how-large-language-models-work.jpg', featured: true, popular: 100, Content: HowLargeLanguageModelsWork,
  },
  {
    slug: 'passkeys-vs-passwords',
    tags: ['passkeys', 'passwords', 'authentication', 'phishing'],
    title: 'Passkeys vs. Passwords: How Phishing-Resistant Login Actually Works',
    description: 'Public-key cryptography replaces shared secrets: how passkeys work, where they beat passwords, and where they still fall short.',
    category: 'Cybersecurity', date: '2026-12-26', readTime: 10, author,
    authorInitials, image: '/images/passkeys-vs-passwords.jpg', popular: 96, Content: PasskeysVsPasswords,
  },
  {
    slug: 'how-dns-works',
    tags: ['dns', 'networking', 'internet', 'protocols'],
    title: "How DNS Works: The Internet's Phone Book, Step by Step",
    description: 'From browser cache to root servers: the full journey of a DNS lookup, record types explained, and how to debug resolution problems.',
    category: 'Systems & Tools', date: '2026-12-25', readTime: 10, author,
    authorInitials, image: '/images/how-dns-works.jpg', popular: 90, Content: HowDnsWorks,
  },
  {
    slug: 'big-o-notation-explained',
    tags: ['big o', 'algorithms', 'complexity', 'performance'],
    title: 'Big O Notation Explained: How to Measure Whether Code Will Scale',
    description: 'Time and space complexity from first principles, with worked examples, growth-rate comparisons, and the mistakes that hide slow code.',
    category: 'Data & Algorithms', date: '2026-12-24', readTime: 11, author,
    authorInitials, image: '/images/big-o-notation-explained.jpg', popular: 94, Content: BigONotationExplained,
  },
  {
    slug: 'how-https-encryption-works',
    tags: ['https', 'tls', 'encryption', 'certificates'],
    title: 'How HTTPS Encryption Works: TLS Handshakes, Certificates, and Trust',
    description: 'What really happens in the TLS handshake, how certificates create trust, and why HTTPS protects far more than passwords.',
    category: 'Cybersecurity', date: '2026-12-23', readTime: 11, author,
    authorInitials, image: '/images/how-https-encryption-works.jpg', popular: 92, Content: HowHttpsEncryptionWorks,
  },
  {
    slug: 'sql-vs-nosql-databases',
    tags: ['sql', 'nosql', 'databases', 'data modeling'],
    title: 'SQL vs. NoSQL: Choosing a Database That Fits Your Data',
    description: 'Relational, document, key-value, and graph stores compared: consistency models, scaling patterns, and a decision framework that holds up.',
    category: 'Data & Algorithms', date: '2026-12-22', readTime: 10, author,
    authorInitials, image: '/images/sql-vs-nosql-databases.jpg', popular: 88, Content: SqlVsNosqlDatabases,
  },
  {
    slug: 'image-formats-webp-avif-jpeg-png',
    tags: ['image formats', 'webp', 'avif', 'web performance'],
    title: 'JPEG vs. PNG vs. WebP vs. AVIF: The Complete Guide to Image Formats',
    description: 'Compression science, quality trade-offs, and browser support compared with real numbers, so you can pick the right format every time.',
    category: 'Web Development', date: '2026-12-21', readTime: 11, author,
    authorInitials, image: '/images/image-formats-webp-avif-jpeg-png.jpg', popular: 89, Content: ImageFormats,
  },
  {
    slug: 'how-to-compress-pdf-without-losing-quality',
    tags: ['pdf', 'compression', 'documents', 'file size'],
    title: 'How to Compress a PDF Without Losing Quality',
    description: 'What actually makes PDFs large, how downsampling and recompression work, and a step-by-step method that keeps text crisp.',
    category: 'Systems & Tools', date: '2026-12-20', readTime: 10, author,
    authorInitials, image: '/images/how-to-compress-pdf-without-losing-quality.jpg', popular: 95, Content: CompressPdf,
  },
  {
    slug: 'git-branching-strategies',
    tags: ['git', 'branching', 'version control', 'workflow'],
    title: 'Git Branching Strategies Compared: Trunk-Based, GitFlow, and GitHub Flow',
    description: 'Three branching models dissected: release cadence, team size, and merge pain compared, with a framework for choosing your own.',
    category: 'Programming', date: '2026-12-19', readTime: 11, author,
    authorInitials, image: '/images/git-branching-strategies.jpg', popular: 87, Content: GitBranchingStrategies,
  },
  {
    slug: 'how-cpus-execute-instructions',
    tags: ['cpu', 'computer architecture', 'pipelining', 'hardware'],
    title: 'How a CPU Executes Instructions: Fetch, Decode, Execute, and the Pipeline',
    description: 'From clock cycles to superscalar pipelines and branch prediction: what your processor actually does billions of times per second.',
    category: 'Systems & Tools', date: '2026-12-18', readTime: 11, author,
    authorInitials, image: '/images/how-cpus-execute-instructions.jpg', popular: 91, Content: HowCpusExecuteInstructions,
  },
  {
    slug: 'rest-api-design-best-practices',
    tags: ['rest', 'api design', 'http', 'backend'],
    title: 'REST API Design Best Practices: Resources, Status Codes, and Versioning',
    description: 'Resource modeling, status codes, pagination, errors, and versioning: a complete, opinionated guide to APIs developers enjoy using.',
    category: 'Web Development', date: '2026-12-17', readTime: 11, author,
    authorInitials, image: '/images/rest-api-design-best-practices.jpg', popular: 93, Content: RestApiDesign,
  },
  {
    slug: 'machine-learning-vs-deep-learning',
    tags: ['machine learning', 'deep learning', 'neural networks', 'ai'],
    title: 'Machine Learning vs. Deep Learning: What Actually Differs',
    description: 'Features, data hunger, compute, and interpretability compared honestly, so you know which approach a problem really needs.',
    category: 'Artificial Intelligence', date: '2026-12-16', readTime: 10, author,
    authorInitials, image: '/images/machine-learning-vs-deep-learning.jpg', popular: 90, Content: MachineLearningVsDeepLearning,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
