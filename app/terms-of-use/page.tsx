import { InfoPage } from '@/components/InfoPage';
import { pageMetadata } from '@/content/seo';
import { SITE_NAME } from '@/content/site';

const description = `The terms that govern your use of ${SITE_NAME} and its content.`;

export const metadata = pageMetadata({ title: 'Terms of Use', description, path: '/terms-of-use/' });

export default function TermsOfUsePage() {
  return (
    <InfoPage title="Terms of Use" tag="The rules" description={description} path="/terms-of-use/">
      <p>
        By accessing {SITE_NAME}, you agree to these terms. If you do not agree, please do not use the site.
      </p>
      <h2 className="article-h2">Content and intellectual property</h2>
      <p>
        Articles, illustrations, and other content on this site are protected by copyright and belong to {SITE_NAME} or
        its licensors. You may read, share links to, and quote brief excerpts of articles with clear attribution and a
        link back to the original page. Republishing full articles, scraping the site at scale, or presenting our
        content as your own is not permitted without prior written permission.
      </p>
      <h2 className="article-h2">Acceptable use</h2>
      <ul>
        <li>Do not attempt to disrupt, overload, or gain unauthorized access to the site or its infrastructure.</li>
        <li>Do not use the site for unlawful purposes or to infringe the rights of others.</li>
        <li>Automated access must respect our robots.txt and reasonable rate limits.</li>
      </ul>
      <h2 className="article-h2">Code examples</h2>
      <p>
        Code snippets in articles are provided for educational purposes. You may use them in your own projects, but you
        are responsible for testing and adapting them; they come without warranty of any kind.
      </p>
      <h2 className="article-h2">External links and tools</h2>
      <p>
        We link to external websites and free tools for your convenience. We do not control those sites and are not
        responsible for their content, availability, or practices. Your use of external sites is governed by their own
        terms.
      </p>
      <h2 className="article-h2">No warranty</h2>
      <p>
        Content is provided &ldquo;as is&rdquo; for general information. We work hard to keep it accurate, but we make
        no guarantees about completeness or fitness for a particular purpose. See our Disclaimer for more detail.
      </p>
      <h2 className="article-h2">Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {SITE_NAME} is not liable for damages arising from your use of, or
        inability to use, this site or its content.
      </p>
      <h2 className="article-h2">Changes</h2>
      <p>
        We may revise these terms from time to time. Continued use of the site after changes are published constitutes
        acceptance of the revised terms.
      </p>
    </InfoPage>
  );
}
