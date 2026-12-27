import Link from 'next/link';
import { BASE_PATH } from '@/content/site';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">S</span> SiliconCrown.</Link><p>An independent journal for curious minds. Exploring what matters, questioning what’s next, and finding meaning in the in-between.</p><div className="socials"><a href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest stories</Link><Link href="/#topics">Topics</Link><Link href="/about/">Our story</Link><Link href="/#newsletter">Newsletter</Link></div>
    <div><h4>Discover</h4><Link href="/topics/artificial-intelligence/">Artificial Intelligence</Link><Link href="/topics/programming/">Programming</Link><Link href="/topics/web-development/">Web Development</Link><Link href="/topics/cybersecurity/">Cybersecurity</Link></div>
    <div><h4>The details</h4><Link href="/contact/">Contact</Link><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms-of-use/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} SiliconCrown Journal. Made with curiosity.</span><span>Independent thinking for a changing world.</span></div></div></footer>;
}
