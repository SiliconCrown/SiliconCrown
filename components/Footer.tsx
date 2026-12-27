import Link from 'next/link';
import { BASE_PATH, MERIDIAN_URL } from '@/content/site';
import { topics, topicPath } from '@/content/taxonomy';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">S</span> SiliconCrown.</Link><p>In-depth, research-style guides to computer science and technology for readers everywhere. Part of the <a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon</a> family of free online tools.</p><div className="socials"><a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon ↗</a><a href={`${MERIDIAN_URL}/category/dev-tools`} target="_blank" rel="noopener noreferrer">Developer tools ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest articles</Link><Link href="/#topics">Topics</Link><Link href="/about/">About us</Link><Link href="/contact/">Contact</Link></div>
    <div><h4>Topics</h4>{topics.map((topic) => <Link key={topic.slug} href={topicPath(topic.name)}>{topic.name}</Link>)}</div>
    <div><h4>The details</h4><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms-of-use/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} SiliconCrown. All rights reserved.</span><span>Free tools at <a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">meridianparagon.com</a></span></div></div></footer>;
}
