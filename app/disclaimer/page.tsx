import { InfoPage } from '@/components/InfoPage';
import { pageMetadata } from '@/content/seo';
import { SITE_NAME } from '@/content/site';

const description = `Important information about the educational nature of ${SITE_NAME} content.`;

export const metadata = pageMetadata({ title: 'Disclaimer', description, path: '/disclaimer/' });

export default function DisclaimerPage() {
  return (
    <InfoPage title="Disclaimer" tag="Please read" description={description} path="/disclaimer/">
      <p>
        The content on {SITE_NAME} is published for general educational and informational purposes about computer
        science and technology. It is not professional advice for your specific situation.
      </p>
      <h2 className="article-h2">Accuracy</h2>
      <p>
        We research articles carefully and check facts against primary sources, but technology changes quickly and
        errors can occur. Figures given as examples are illustrative unless stated otherwise. Always verify critical
        details against official documentation before acting on them.
      </p>
      <h2 className="article-h2">Security guidance</h2>
      <p>
        Cybersecurity articles explain concepts and general best practices. They are not a substitute for a professional
        security assessment of your systems. Never test techniques described here on systems you do not own or do not
        have explicit permission to test.
      </p>
      <h2 className="article-h2">External tools and links</h2>
      <p>
        Articles recommend free tools, including those on our sister site MeridianParagon. Tools are provided as-is;
        check results before relying on them for important work, and review each site&rsquo;s own terms and privacy
        policy.
      </p>
      <h2 className="article-h2">Advertising and affiliate disclosure</h2>
      <p>
        This site may display advertising. Advertising does not influence our editorial conclusions, and sponsored
        content, if ever published, will be clearly labeled.
      </p>
      <h2 className="article-h2">No liability</h2>
      <p>
        To the fullest extent permitted by law, {SITE_NAME} accepts no liability for loss or damage arising from
        reliance on information published here. Your use of the site is at your own discretion and risk.
      </p>
    </InfoPage>
  );
}
