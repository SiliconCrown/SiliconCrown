import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, photo, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@/content/site';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';
import { StoryExplorer } from '@/components/StoryExplorer';
import { Newsletter } from '@/components/Newsletter';

const featured = posts.find((post) => post.featured)!;
const sideStories = posts.filter((post) => post.slug !== featured.slug).slice(0, 2);

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/', absoluteTitle: true });

export default function HomePage() {
  return <main id="home">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: SITE_NAME, url: absoluteUrl('/'), logo: { '@type': 'ImageObject', url: absoluteUrl('/icons/icon-512.png'), width: 512, height: 512 }, sameAs: ['https://meridianparagon.com'] },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, inLanguage: 'en', publisher: { '@id': absoluteUrl('/#organization') } },
    ] }}/>
    <section className="wrap hero"><div><div className="eyebrow">Independent ideas journal · Est. 2024</div><h1>Ideas for a<br/>world in <em>motion.</em></h1><p className="hero-copy">Thoughtful perspectives on technology, creativity, business and the little things shaping what comes next. Curiosity lives here.</p><div className="hero-meta"><div className="avatar-stack"><span className="avatar">AL</span><span className="avatar">JM</span><span className="avatar">SK</span></div><small><strong>Made for the curious.</strong><br/>New perspectives, every week.</small></div></div>
      <div className="hero-visual"><img src={photo(featured.image)} width={1200} height={860} fetchPriority="high" alt={featured.title}/><span className="hero-stamp">The Sunday Edit · No. 018</span><div className="hero-caption"><span>Editor&apos;s letter · {featured.readTime} min read</span><h3>{featured.title}</h3><Link href={`/posts/${featured.slug}/`}>Read the feature ↗</Link></div><div className="floating-note"><strong>04.28</strong>Issue / 2026</div></div>
    </section>
    <div className="ticker"><div className="wrap ticker-inner"><span className="ticker-label">ON OUR RADAR</span><div className="ticker-topics"><span>Artificial Intelligence</span><span>Programming</span><span>Cybersecurity</span><span>Data &amp; Algorithms</span></div></div></div>
    <section className="wrap" id="stories"><div className="section-head"><div><div className="eyebrow">A considered collection</div><h2>Stories worth your time.</h2></div><p>Fresh thinking, carefully selected.</p></div>
      <div className="feature-row"><article className="feature-card"><Link className="feature-image" href={`/posts/${featured.slug}/`}><img loading="lazy" width={900} height={600} src={photo(featured.image)} alt={featured.title}/></Link><div className="feature-content"><span className="tag">{featured.category} · Featured</span><h3><Link href={`/posts/${featured.slug}/`}>{featured.title}</Link></h3><p>{featured.description}</p><div className="byline"><span className="mini">{featured.authorInitials}</span><span>{featured.author} · {featured.readTime} min read</span></div></div></article>
        <div className="feature-side">{sideStories.map((post) => <article className="mini-feature" key={post.slug}><Link href={`/posts/${post.slug}/`}><img loading="lazy" width={112} height={112} src={photo(post.image)} alt={post.title}/></Link><div><span className="tag">{post.category}</span><h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3><small>{post.readTime} min read · {post.date}</small></div></article>)}</div>
      </div>
      <StoryExplorer/>
    </section>
    <section className="wrap split-section"><Newsletter/><div className="editor-card" id="about"><div><div className="eyebrow">A note from the editors</div><div className="editor-top" style={{marginTop:22}}><div className="editor-avatar">NS</div><div><strong className="editor-name">The SiliconCrown team</strong><div className="editor-sub">Independent by nature. Curious by default.</div></div></div><h3>We believe good ideas deserve room to breathe.</h3><p>SiliconCrown is an independent journal exploring the people, tools and shifts shaping tomorrow. We publish with intention, stay curious, and put readers first.</p></div><Link className="editor-link" href="/about/">A little more about us ↗</Link></div></section>
    <section className="wrap" id="topics"><div className="section-head"><div><div className="eyebrow">Find your next rabbit hole</div><h2>Explore by topic.</h2></div><p>Follow what makes you curious.</p></div><div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div></section>
  </main>;
}
