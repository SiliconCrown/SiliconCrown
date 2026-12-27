// Set NEXT_PUBLIC_SITE_URL to the real address before building for GitHub Pages,
// e.g. https://SiliconCrown.github.io/SiliconCrown
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://SiliconCrown.github.io/SiliconCrown').replace(/\/+$/, '');
export const SITE_NAME = 'SiliconCrown';
export const SITE_TITLE = 'SiliconCrown — Computer Science & Technology, Explained in Depth';
export const SITE_DESCRIPTION =
  'In-depth, research-style guides to computer science and technology: artificial intelligence, programming, web development, cybersecurity, data, algorithms, and the systems behind modern software.';

export const MERIDIAN_URL = 'https://meridianparagon.com';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// All images are our own files in public/ (paths start with "/").
// No online or hotlinked images are used anywhere on this site.
/** Full address, for social previews, schema, sitemap and feeds. */
export const imageUrl = (image: string) => absoluteUrl(image);
/** Address for an <img> on the page. */
export const photo = (image: string) => `${BASE_PATH}${image}`;
