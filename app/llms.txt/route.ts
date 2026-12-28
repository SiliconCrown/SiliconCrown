import { posts } from '@/content/posts';
import { absoluteUrl, MERIDIAN_URL, SITE_DESCRIPTION, SITE_NAME } from '@/content/site';

export const dynamic = 'force-static';

export function GET() {
  const list = posts.map((post) => `- [${post.title}](${absoluteUrl(`/posts/${post.slug}/`)}): ${post.description}`).join('\n');
  return new Response(`# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}\n\n## Stories\n\n${list}\n\n## Free Tools\n\n- [MeridianParagon](${MERIDIAN_URL}): Free online tools — calculators, PDF, image, video, developer and converter tools.\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
