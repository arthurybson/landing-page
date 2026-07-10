import { MetadataRoute } from 'next';

/**
 * Responsibility: Generates the robots.txt for search engines.
 *
 * Covers:
 * - Allow/Disallow rules
 * - Sitemap declaration
 *
 * Created by João Lucas @jonorusc
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://arthurybson.adv.br/sitemap.xml',
  };
}
