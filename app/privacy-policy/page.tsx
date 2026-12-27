import { InfoPage } from '@/components/InfoPage';
import { pageMetadata } from '@/content/seo';
import { MERIDIAN_URL, SITE_NAME } from '@/content/site';

const description = `How ${SITE_NAME} handles data, cookies, analytics, and advertising.`;

export const metadata = pageMetadata({ title: 'Privacy Policy', description, path: '/privacy-policy/' });

export default function PrivacyPolicyPage() {
  return (
    <InfoPage title="Privacy Policy" tag="Your data" description={description} path="/privacy-policy/">
      <p>
        This policy explains what information {SITE_NAME} collects when you read this site, why, and the choices you
        have. We keep data collection to the minimum needed to run and improve the publication.
      </p>
      <h2 className="article-h2">Information we collect</h2>
      <p>
        We do not ask you to create an account to read articles. Like most websites, our hosting and analytics
        providers may automatically record technical information such as your IP address, browser type, device type,
        referring page, and the pages you visit. This is used in aggregate to understand readership and fix problems.
      </p>
      <h2 className="article-h2">Cookies and local storage</h2>
      <p>
        This site stores small preferences in your browser, such as your light or dark theme choice and reading
        progress. These stay on your device. Third-party services described below may set their own cookies.
      </p>
      <h2 className="article-h2">Analytics</h2>
      <p>
        We may use privacy-respecting analytics to count page views and see which topics readers value. Analytics data
        is aggregated and is not used to identify individual readers.
      </p>
      <h2 className="article-h2">Advertising</h2>
      <p>
        This site may display advertising, including through Google AdSense. Advertising partners may use cookies to
        serve and measure ads, including personalized ads based on your visits to this and other websites. You can
        manage ad personalization in your Google account settings, and you can block or delete cookies in your browser
        settings at any time; the site will continue to work.
      </p>
      <h2 className="article-h2">External links</h2>
      <p>
        Articles link to external sites, including our sister site{' '}
        <a className="article-link" href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon</a>.
        Those sites have their own privacy policies, which we encourage you to read. We are not responsible for the
        practices of external sites.
      </p>
      <h2 className="article-h2">Children</h2>
      <p>
        This publication is written for a general adult audience and is not directed at children under 13. We do not
        knowingly collect personal information from children.
      </p>
      <h2 className="article-h2">Your choices</h2>
      <p>
        You may disable cookies, use private browsing, or use tracker-blocking tools; reading remains fully available.
        Depending on your jurisdiction, you may have rights to access, correct, or delete personal data held about you
        by our service providers.
      </p>
      <h2 className="article-h2">Changes to this policy</h2>
      <p>
        We may update this policy as the site evolves. Material changes will be reflected on this page, and the updated
        version takes effect when published.
      </p>
    </InfoPage>
  );
}
