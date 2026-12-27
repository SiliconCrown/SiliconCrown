import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, MERIDIAN_URL, photo, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@/content/site';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';
import { StoryExplorer } from '@/components/StoryExplorer';
import { Newsletter } from '@/components/Newsletter';

const featured = posts.find((post) => post.featured) ?? posts[0];
const sideStories = posts.filter((post) => post.slug !== featured.slug).slice(0, 2);

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/', absoluteTitle: true });

export default function HomePage() {
  return <main id="home">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: SITE_NAME, url: absoluteUrl('/') },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') } },
    ] }}/>
    <section className="wrap hero"><div><div className="eyebrow">Computer science &amp; technology, in depth</div><h1>Understand how<br/>computing <em>works.</em></h1><p className="hero-copy">Research-style guides to artificial intelligence, programming, cybersecurity, data, and the systems behind modern software — with the numbers, comparisons, and trade-offs included.</p><div className="hero-meta"><div className="avatar-stack"><span className="avatar">ET</span></div><small><strong>Written for readers everywhere.</strong><br/>Deep guides, published regularly.</small></div></div>
      <div className="hero-visual"><img src={photo(featured.image)} width={1200} height={860} fetchPriority="high" alt={featured.title}/><span className="hero-stamp">Featured guide</span><div className="hero-caption"><span>{featured.category} · {featured.readTime} min read</span><h3>{featured.title}</h3><Link href={`/posts/${featured.slug}/`}>Read the guide ↗</Link></div><div className="floating-note"><strong>{posts.length}</strong>Guides</div></div>
    </section>
    <div className="ticker"><div className="wrap ticker-inner"><span className="ticker-label">TOPICS</span><div className="ticker-topics">{topics.map((topic) => <span key={topic.slug}>{topic.name}</span>)}</div></div></div>
    <section className="wrap" id="stories"><div className="section-head"><div><div className="eyebrow">Latest guides</div><h2>Articles worth your time.</h2></div><p>Deep, verified, and practical.</p></div>
      <div className="feature-row"><article className="feature-card"><Link className="feature-image" href={`/posts/${featured.slug}/`}><img loading="lazy" width={900} height={600} src={photo(featured.image)} alt={featured.title}/></Link><div className="feature-content"><span className="tag">{featured.category} · Featured</span><h3><Link href={`/posts/${featured.slug}/`}>{featured.title}</Link></h3><p>{featured.description}</p><div className="byline"><span className="mini">{featured.authorInitials}</span><span>{featured.author} · {featured.readTime} min read</span></div></div></article>
        <div className="feature-side">{sideStories.map((post) => <article className="mini-feature" key={post.slug}><Link href={`/posts/${post.slug}/`}><img loading="lazy" width={112} height={112} src={photo(post.image)} alt={post.title}/></Link><div><span className="tag">{post.category}</span><h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3><small>{post.readTime} min read · {post.date}</small></div></article>)}</div>
      </div>
      <StoryExplorer/>
    </section>
    <section className="wrap split-section"><Newsletter/><div className="editor-card" id="about"><div><div className="eyebrow">From the editors</div><div className="editor-top" style={{marginTop:22}}><div className="editor-avatar">ET</div><div><strong className="editor-name">The editorial team</strong><div className="editor-sub">Depth first. Hype never.</div></div></div><h3>Shallow answers are everywhere. We publish the deep ones.</h3><p>Every guide starts from first principles, shows its working, and compares the alternatives honestly. Pair them with around 400 free tools at <a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">meridianparagon.com</a>.</p></div><Link className="editor-link" href="/about/">More about us ↗</Link></div></section>
    <section className="wrap" id="topics"><div className="section-head"><div><div className="eyebrow">Browse the archive</div><h2>Explore by topic.</h2></div><p>Follow your curiosity.</p></div><div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div></section>
  </main>;
}
