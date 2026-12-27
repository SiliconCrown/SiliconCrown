import Link from 'next/link';
import { InfoPage } from '@/components/InfoPage';
import { pageMetadata } from '@/content/seo';
import { MERIDIAN_URL, SITE_NAME } from '@/content/site';
import { topics, topicPath } from '@/content/taxonomy';

const description = `${SITE_NAME} publishes in-depth, research-style guides to computer science and technology for an international readership.`;

export const metadata = pageMetadata({ title: 'About', description, path: '/about/' });

export default function AboutPage() {
  return (
    <InfoPage title="About" tag="Who we are" description={description} path="/about/">
      <p>
        Most technology writing online is either too shallow to be useful or too dense to finish. {SITE_NAME} exists to
        close that gap. Every article here is a deep, carefully structured guide: we start from first principles, show
        the numbers, compare the alternatives honestly, and end with the mistakes and limitations that marketing pages
        leave out.
      </p>
      <h2 className="article-h2">What we cover</h2>
      <p>Our coverage spans the core of modern computing:</p>
      <ul>
        {topics.map((topic) => (
          <li key={topic.slug}>
            <Link className="article-link" href={topicPath(topic.name)}>{topic.name}</Link> — {topic.description}
          </li>
        ))}
      </ul>
      <h2 className="article-h2">How we write</h2>
      <p>
        Articles are researched before they are written. Claims are checked against primary documentation and
        well-established results, examples use concrete numbers rather than hand-waving, and comparison tables lay out
        trade-offs side by side. Where a figure is illustrative rather than measured, we say so. The goal is simple:
        after reading, you should understand not just what to do, but why it works.
      </p>
      <h2 className="article-h2">Our sister site</h2>
      <p>
        {SITE_NAME} is published alongside{' '}
        <a className="article-link" href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon</a>,
        a collection of around 400 free online tools — calculators, converters, developer utilities, and image, PDF,
        and video tools that run in your browser. Many of our articles end with a short list of relevant free tools so
        you can put the ideas into practice immediately.
      </p>
      <h2 className="article-h2">Who writes here</h2>
      <p>
        Articles are produced by our editorial team and reviewed for technical accuracy before publication. We write in
        English for readers around the world, and we aim for the depth of a research paper with the readability of a
        good magazine feature.
      </p>
    </InfoPage>
  );
}
