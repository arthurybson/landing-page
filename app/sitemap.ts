import { MetadataRoute } from 'next';

/**
 * Responsibility: Generates the sitemap.xml for search engines.
 *
 * Covers:
 * - Root domain indexing
 * - Update frequency and priority
 *
 * Created by João Lucas @jonorusc
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://arthurybson.adv.br';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    // Aqui você pode adicionar outras rotas estáticas futuramente
  ];
}
