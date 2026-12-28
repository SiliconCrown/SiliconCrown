import WhatIsMeridianparagon from './posts/what-is-meridianparagon.mdx';
import MeridianparagonToolsHub from './posts/meridianparagon-free-online-tools-hub.mdx';
import MeridianparagonPdfTools from './posts/meridianparagon-pdf-tools.mdx';
import MeridianparagonImageTools from './posts/meridianparagon-image-tools.mdx';
import MeridianparagonDeveloperTools from './posts/meridianparagon-developer-tools.mdx';
import MeridianparagonCalculators from './posts/meridianparagon-calculators.mdx';
import MeridianparagonConverters from './posts/meridianparagon-converters.mdx';
import MeridianparagonVideoTools from './posts/meridianparagon-video-tools.mdx';
import MeridianparagonProductivity from './posts/meridianparagon-productivity-workflow.mdx';
import WhyChooseMeridianparagon from './posts/why-choose-meridianparagon.mdx';
import HowCompilersWork from './posts/how-compilers-work.mdx';
import HowWifiWorks from './posts/how-wifi-works.mdx';
import RansomwareExplained from './posts/ransomware-explained.mdx';
import HowSsdsWork from './posts/how-ssds-work.mdx';
import RecursionExplained from './posts/recursion-explained.mdx';
import HowRecommendationAlgorithmsWork from './posts/how-recommendation-algorithms-work.mdx';
import DockerContainersExplained from './posts/docker-containers-explained.mdx';
import HowOauthWorks from './posts/how-oauth-works.mdx';
import SortingAlgorithmsCompared from './posts/sorting-algorithms-compared.mdx';
import HowCloudComputingWorks from './posts/how-cloud-computing-works.mdx';
import PromptEngineeringGuide from './posts/prompt-engineering-guide.mdx';
import HowBrowsersRenderPages from './posts/how-browsers-render-pages.mdx';
import HowVpnsWork from './posts/how-vpns-work.mdx';
import TcpVsUdp from './posts/tcp-vs-udp.mdx';
import HowSearchEnginesWork from './posts/how-search-engines-work.mdx';
import PythonVsJavascript from './posts/python-vs-javascript.mdx';
import HowBlockchainWorks from './posts/how-blockchain-works.mdx';
import HowQrCodesWork from './posts/how-qr-codes-work.mdx';
import CachingExplained from './posts/caching-explained.mdx';
import HowOperatingSystemsWork from './posts/how-operating-systems-work.mdx';
import EssentialDataStructures from './posts/essential-data-structures.mdx';
import HowVideoCompressionWorks from './posts/how-video-compression-works.mdx';
import TwoFactorAuthentication from './posts/two-factor-authentication-explained.mdx';
import HowGpusWork from './posts/how-gpus-work.mdx';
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
    slug: 'what-is-meridianparagon',
    tags: ["meridianparagon", "free online tools", "online tools", "productivity"],
    title: 'What Is MeridianParagon? A Complete Guide to the Free Online Tools Platform',
    description: 'Meet MeridianParagon: 383 free online tools across 18 categories that run privately in your browser with no sign-up.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/what-is-meridianparagon.jpg', popular: 100, Content: WhatIsMeridianparagon,
  },
  {
    slug: 'meridianparagon-free-online-tools-hub',
    tags: ["meridianparagon", "free online tools", "tools hub", "productivity"],
    title: 'MeridianParagon Free Online Tools Hub: 383 Tools Across 18 Categories',
    description: 'One MeridianParagon tools hub for PDF, image, video, calculator, converter and developer tasks — free online tools in one place.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-free-online-tools-hub.jpg', popular: 99, Content: MeridianparagonToolsHub,
  },
  {
    slug: 'meridianparagon-pdf-tools',
    tags: ["meridianparagon", "meridianparagon pdf tools", "pdf tools", "free online tools"],
    title: 'MeridianParagon PDF Tools: Convert, Edit, and Organize PDFs Free in Your Browser',
    description: 'Explore 34 MeridianParagon PDF tools to convert, merge, organize and sign PDFs free online without uploading your documents.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-pdf-tools.jpg', popular: 98, Content: MeridianparagonPdfTools,
  },
  {
    slug: 'meridianparagon-image-tools',
    tags: ["meridianparagon", "meridianparagon image tools", "image tools", "free online tools"],
    title: 'MeridianParagon Image Tools: Edit, Convert, and Compress Photos Without Uploading',
    description: '43 MeridianParagon image tools for editing, converting and compressing photos free online, privately in your browser.',
    category: 'Web Development', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-image-tools.jpg', popular: 97, Content: MeridianparagonImageTools,
  },
  {
    slug: 'meridianparagon-developer-tools',
    tags: ["meridianparagon", "meridianparagon developer tools", "developer tools", "free online tools"],
    title: 'MeridianParagon Developer Tools: Format, Convert, and Debug Code Faster',
    description: '52 MeridianParagon developer tools to format, convert and debug code with free online tools that keep your data in the browser.',
    category: 'Programming', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-developer-tools.jpg', popular: 96, Content: MeridianparagonDeveloperTools,
  },
  {
    slug: 'meridianparagon-calculators',
    tags: ["meridianparagon", "meridianparagon calculators", "calculators", "free online tools"],
    title: 'MeridianParagon Calculators: Free Online Calculators for Health, Work, and Everyday Math',
    description: '63 MeridianParagon calculators for health, work and everyday math — free online calculators with instant results, no sign-up.',
    category: 'Data & Algorithms', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-calculators.jpg', popular: 95, Content: MeridianparagonCalculators,
  },
  {
    slug: 'meridianparagon-converters',
    tags: ["meridianparagon", "meridianparagon converters", "converters", "free online tools"],
    title: 'MeridianParagon Converters: Free Unit, File, and Language Conversion Tools',
    description: 'MeridianParagon converters turn units, files and languages into what you need — free online converter tools, instant and private.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-converters.jpg', popular: 94, Content: MeridianparagonConverters,
  },
  {
    slug: 'meridianparagon-video-tools',
    tags: ["meridianparagon", "meridianparagon video tools", "video tools", "free online tools"],
    title: 'MeridianParagon Video Tools: Convert, Trim, and Edit Video Free in Your Browser',
    description: '35 MeridianParagon video tools to convert, trim, crop and subtitle video free online with no upload and no watermark.',
    category: 'Web Development', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-video-tools.jpg', popular: 93, Content: MeridianparagonVideoTools,
  },
  {
    slug: 'meridianparagon-productivity-workflow',
    tags: ["meridianparagon", "productivity", "free online tools", "workflow"],
    title: 'A MeridianParagon Productivity Workflow: Plan, Focus, and Finish Everyday Tasks',
    description: 'Build a daily productivity workflow with MeridianParagon free online tools for planning, focus, invoices and everyday tasks.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/meridianparagon-productivity-workflow.jpg', popular: 92, Content: MeridianparagonProductivity,
  },
  {
    slug: 'why-choose-meridianparagon',
    tags: ["meridianparagon", "free online tools", "privacy", "browser tools"],
    title: 'Why Choose MeridianParagon? Private, Free, Browser-Based Tools With No Sign-Up',
    description: 'Why choose MeridianParagon tools? Private browser-based processing, 383 free online tools, no sign-up and no watermarks.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/why-choose-meridianparagon.jpg', popular: 91, Content: WhyChooseMeridianparagon,
  },
  {
    slug: 'how-compilers-work',
    tags: ['compilers', 'programming', 'code generation', 'llvm'],
    title: 'How Compilers Work: From Source Code to Machine Instructions',
    description: 'Lexing, parsing, optimization, and code generation: how human-readable code becomes instructions a CPU can execute.',
    category: 'Programming', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-compilers-work.jpg', popular: 98, Content: HowCompilersWork,
  },
  {
    slug: 'how-wifi-works',
    tags: ['wifi', 'networking', 'wireless', 'router'],
    title: 'How Wi-Fi Works: Radio Waves, Channels, and Why Your Signal Drops',
    description: 'Frequencies, channels, interference, and roaming explained, with practical fixes for dead zones and slow rooms.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-wifi-works.jpg', popular: 97, Content: HowWifiWorks,
  },
  {
    slug: 'ransomware-explained',
    tags: ['ransomware', 'malware', 'backups', 'security'],
    title: 'Ransomware Explained: How Attacks Work and How to Defend Against Them',
    description: 'Encryption extortion, double extortion, and the backup and patching habits that actually stop ransomware.',
    category: 'Cybersecurity', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/ransomware-explained.jpg', popular: 96, Content: RansomwareExplained,
  },
  {
    slug: 'how-ssds-work',
    tags: ['ssd', 'storage', 'flash memory', 'hardware'],
    title: 'How SSDs Work: Flash Memory, Controllers, and Why They Wear Out',
    description: 'NAND cells, wear leveling, TRIM, and endurance ratings: why solid-state drives are fast and finite.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-ssds-work.jpg', popular: 95, Content: HowSsdsWork,
  },
  {
    slug: 'recursion-explained',
    tags: ['recursion', 'algorithms', 'programming', 'call stack'],
    title: 'Recursion Explained: Base Cases, Call Stacks, and Thinking in Smaller Problems',
    description: 'Base cases, stack frames, and memoization, with worked traces that make recursive thinking click.',
    category: 'Programming', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/recursion-explained.jpg', popular: 94, Content: RecursionExplained,
  },
  {
    slug: 'how-recommendation-algorithms-work',
    tags: ['recommendations', 'algorithms', 'feeds', 'machine learning'],
    title: 'How Recommendation Algorithms Work: Feeds, Filters, and Feedback Loops',
    description: 'Collaborative filtering, ranking scores, and feedback loops behind the feeds that decide what you see.',
    category: 'Artificial Intelligence', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-recommendation-algorithms-work.jpg', popular: 99, Content: HowRecommendationAlgorithmsWork,
  },
  {
    slug: 'docker-containers-explained',
    tags: ['docker', 'containers', 'devops', 'linux'],
    title: 'Docker and Containers Explained: Images, Isolation, and Why Developers Love Them',
    description: 'Images, layers, namespaces, and cgroups: how containers package software without virtual machines.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/docker-containers-explained.jpg', popular: 98, Content: DockerContainersExplained,
  },
  {
    slug: 'how-oauth-works',
    tags: ['oauth', 'authentication', 'tokens', 'security'],
    title: 'How OAuth Works: Tokens, Scopes, and Signing In Without Sharing Passwords',
    description: 'Authorization codes, access tokens, scopes, and PKCE explained step by step with real flows.',
    category: 'Cybersecurity', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-oauth-works.jpg', popular: 95, Content: HowOauthWorks,
  },
  {
    slug: 'sorting-algorithms-compared',
    tags: ['sorting', 'algorithms', 'complexity', 'data structures'],
    title: 'Sorting Algorithms Compared: Bubble, Merge, Quick, and When Each Wins',
    description: 'Complexity, stability, and memory compared across the classic sorts, with guidance for real data.',
    category: 'Data & Algorithms', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/sorting-algorithms-compared.jpg', popular: 93, Content: SortingAlgorithmsCompared,
  },
  {
    slug: 'how-cloud-computing-works',
    tags: ['cloud computing', 'virtualization', 'servers', 'infrastructure'],
    title: 'How Cloud Computing Works: Virtual Machines, Regions, and Renting the Internet',
    description: 'Virtualization, regions, managed services, and the economics of renting compute by the second.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-cloud-computing-works.jpg', popular: 97, Content: HowCloudComputingWorks,
  },
  {
    slug: 'prompt-engineering-guide',
    tags: ['prompt engineering', 'ai', 'llm', 'productivity'],
    title: 'Prompt Engineering Guide: Getting Reliable Answers from AI Models',
    description: 'Structure, examples, constraints, and evaluation: practical techniques for dependable AI output.',
    category: 'Artificial Intelligence', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/prompt-engineering-guide.jpg', popular: 99, Content: PromptEngineeringGuide,
  },
  {
    slug: 'how-browsers-render-pages',
    tags: ['browsers', 'rendering', 'web performance', 'css'],
    title: 'How Browsers Render Pages: Parsing, Layout, Paint, and the Critical Path',
    description: 'DOM, CSSOM, layout, and compositing: the pipeline between HTML bytes and pixels on screen.',
    category: 'Web Development', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-browsers-render-pages.jpg', popular: 96, Content: HowBrowsersRenderPages,
  },
  {
    slug: 'how-vpns-work',
    tags: ['vpn','encryption','privacy','networking'],
    title: 'How VPNs Work: Tunnels, Encryption, and What They Cannot Hide',
    description: 'Inside the encrypted tunnel: protocols, handshakes, and honest limits of what a VPN protects and what it never can.',
    category: 'Cybersecurity', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-vpns-work.jpg', popular: 99, Content: HowVpnsWork,
  },
  {
    slug: 'tcp-vs-udp',
    tags: ['tcp','udp','networking','protocols'],
    title: 'TCP vs. UDP: Reliability, Speed, and Choosing the Right Protocol',
    description: 'Handshakes, retransmission, and head-of-line blocking compared, with a practical framework for picking the right transport.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/tcp-vs-udp.jpg', popular: 97, Content: TcpVsUdp,
  },
  {
    slug: 'how-search-engines-work',
    tags: ['search engines','seo','indexing','ranking'],
    title: 'How Search Engines Work: Crawling, Indexing, and Ranking Explained',
    description: 'From crawler queues to inverted indexes and ranking signals: the machinery behind every search result page.',
    category: 'Web Development', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-search-engines-work.jpg', popular: 98, Content: HowSearchEnginesWork,
  },
  {
    slug: 'python-vs-javascript',
    tags: ['python','javascript','programming languages','careers'],
    title: 'Python vs. JavaScript: Choosing Your First (or Next) Programming Language',
    description: 'Syntax, ecosystems, performance, and job markets compared honestly, so you pick the language that fits your goals.',
    category: 'Programming', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/python-vs-javascript.jpg', popular: 96, Content: PythonVsJavascript,
  },
  {
    slug: 'how-blockchain-works',
    tags: ['blockchain','hashing','consensus','distributed systems'],
    title: 'How Blockchain Works: Blocks, Hashes, and Distributed Consensus',
    description: 'Hash-linked blocks, Merkle trees, and consensus algorithms explained as technology, without the hype.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-blockchain-works.jpg', popular: 90, Content: HowBlockchainWorks,
  },
  {
    slug: 'how-qr-codes-work',
    tags: ['qr codes','encoding','error correction','scanning'],
    title: 'How QR Codes Work: Encoding Data in a Grid of Squares',
    description: 'Finder patterns, Reed-Solomon error correction, and masking: how a printed square survives damage and still scans.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-qr-codes-work.jpg', popular: 92, Content: HowQrCodesWork,
  },
  {
    slug: 'caching-explained',
    tags: ['caching','cdn','web performance','http'],
    title: 'Caching Explained: How Browsers, CDNs, and Servers Avoid Doing Work Twice',
    description: 'Cache layers, freshness rules, and invalidation strategies that make the web feel instant.',
    category: 'Web Development', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/caching-explained.jpg', popular: 95, Content: CachingExplained,
  },
  {
    slug: 'how-operating-systems-work',
    tags: ['operating systems','kernel','processes','memory'],
    title: 'How Operating Systems Work: Processes, Memory, and the Kernel',
    description: 'Scheduling, virtual memory, and system calls: what your OS does between your click and the result.',
    category: 'Systems & Tools', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-operating-systems-work.jpg', popular: 94, Content: HowOperatingSystemsWork,
  },
  {
    slug: 'essential-data-structures',
    tags: ['data structures','hash tables','trees','graphs'],
    title: 'Essential Data Structures: Arrays, Hash Tables, Trees, and Graphs',
    description: 'The four structures behind almost every program, compared by operations, memory, and real-world trade-offs.',
    category: 'Data & Algorithms', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/essential-data-structures.jpg', popular: 93, Content: EssentialDataStructures,
  },
  {
    slug: 'how-video-compression-works',
    tags: ['video','codecs','compression','streaming'],
    title: 'How Video Compression Works: Codecs, Keyframes, and Bitrate',
    description: 'Why raw video is enormous, how codecs predict frames, and what bitrate really buys you.',
    category: 'Web Development', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-video-compression-works.jpg', popular: 91, Content: HowVideoCompressionWorks,
  },
  {
    slug: 'two-factor-authentication-explained',
    tags: ['two-factor authentication','totp','security keys','accounts'],
    title: 'Two-Factor Authentication Explained: TOTP, SMS, and Security Keys',
    description: 'How authenticator codes are generated, why SMS is the weakest factor, and when hardware keys win.',
    category: 'Cybersecurity', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/two-factor-authentication-explained.jpg', popular: 97, Content: TwoFactorAuthentication,
  },
  {
    slug: 'how-gpus-work',
    tags: ['gpu','parallel computing','ai hardware','graphics'],
    title: 'How GPUs Work: Thousands of Small Cores and the Parallel Revolution',
    description: 'SIMT execution, memory bandwidth, and why graphics chips became the engine of modern AI.',
    category: 'Artificial Intelligence', date: '2026-12-28', readTime: 11, author,
    authorInitials, image: '/images/how-gpus-work.jpg', popular: 95, Content: HowGpusWork,
  },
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
