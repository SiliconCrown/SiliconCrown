import type { Metadata } from 'next';
import { absoluteUrl, DEFAULT_IMAGE, SITE_NAME } from './site';

type Options = {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
  type?: 'website' | 'article' | 'profile';
  imageWidth?: number;
  imageHeight?: number;
};

export const feeds = {
  'application/rss+xml': absoluteUrl('/rss.xml'),
  'application/feed+json': absoluteUrl('/feed.json'),
};

export function pageMetadata({ title, description, path, image = DEFAULT_IMAGE, absoluteTitle, type = 'website', imageWidth = 1200, imageHeight = 630 }: Options): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: image, width: imageWidth, height: imageHeight, alt: title }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, types: feeds, languages: { en: url, 'x-default': url } },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: { type, siteName: SITE_NAME, locale: 'en_US', title, description, url, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export const breadcrumbs = (items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(path) })),
});

export const itemList = (paths: string[]) => ({
  '@type': 'ItemList',
  itemListElement: paths.map((path, index) => ({ '@type': 'ListItem', position: index + 1, url: absoluteUrl(path) })),
});
