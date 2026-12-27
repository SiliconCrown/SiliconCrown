import Link from 'next/link';
import { InfoPage } from '@/components/InfoPage';
import { pageMetadata } from '@/content/seo';
import { MERIDIAN_URL, SITE_NAME } from '@/content/site';

const description = `How to reach the team behind ${SITE_NAME} with corrections, questions, and topic suggestions.`;

export const metadata = pageMetadata({ title: 'Contact', description, path: '/contact/' });

export default function ContactPage() {
  return (
    <InfoPage title="Contact" tag="Get in touch" description={description} path="/contact/">
      <p>
        We read every message about corrections, unclear explanations, and topics you would like us to cover. To keep
        this site free of spam and to protect our readers, we do not publish direct contact details here.
      </p>
      <h2 className="article-h2">Reaching the team</h2>
      <p>
        {SITE_NAME} is part of the{' '}
        <a className="article-link" href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon</a>{' '}
        family. The fastest way to reach us is through the MeridianParagon website, where you will find the current
        ways to get in touch with the team. Please mention the article title or URL you are writing about so we can
        find the right page quickly.
      </p>
      <h2 className="article-h2">Corrections</h2>
      <p>
        If you spot a factual error, a broken example, or a number that does not add up, we want to know. Tell us the
        article, the section, and what you believe is wrong — ideally with a source. Verified corrections are applied
        to the article and noted in its update history.
      </p>
      <h2 className="article-h2">Topic suggestions</h2>
      <p>
        We choose topics based on what readers are searching for and where existing explanations fall short. If there is
        a computer science or technology question you have never seen answered properly, suggest it through
        MeridianParagon and we will consider it for a future guide.
      </p>
      <p>
        Looking for a tool instead? Browse the free calculators, converters, and developer utilities at{' '}
        <a className="article-link" href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">meridianparagon.com</a>,
        or start from our <Link className="article-link" href="/#topics">topic index</Link>.
      </p>
    </InfoPage>
  );
}
