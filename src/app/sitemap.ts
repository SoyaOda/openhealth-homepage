import type { MetadataRoute } from 'next'
import { APP_RESCUE_GUIDE_SLUGS } from '@/lib/appRescueGuides'

const baseUrl = 'https://www.openhealth.co.jp'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  // All 10 programmatic SEO technical guides × 2 locales (ja / en) = 20 static guide URLs
  const guideEntries: MetadataRoute.Sitemap = APP_RESCUE_GUIDE_SLUGS.flatMap((slug) => {
    const jaUrl = `${baseUrl}/ja/app-rescue/guides/${slug}`
    const enUrl = `${baseUrl}/en/app-rescue/guides/${slug}`
    return [
      {
        url: jaUrl,
        lastModified: now,
        alternates: { languages: { ja: jaUrl, en: enUrl } },
      },
      {
        url: enUrl,
        lastModified: now,
        alternates: { languages: { ja: jaUrl, en: enUrl } },
      },
    ]
  })

  return [
    {
      url: `${baseUrl}/ja`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja`, en: `${baseUrl}/en` } },
    },
    {
      url: `${baseUrl}/en`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja`, en: `${baseUrl}/en` } },
    },
    {
      url: `${baseUrl}/ja/app-rescue`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja/app-rescue`, en: `${baseUrl}/en/app-rescue` } },
    },
    {
      url: `${baseUrl}/en/app-rescue`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja/app-rescue`, en: `${baseUrl}/en/app-rescue` } },
    },
    {
      url: `${baseUrl}/ja/app-rescue/case-study`,
      lastModified: now,
      alternates: {
        languages: {
          ja: `${baseUrl}/ja/app-rescue/case-study`,
          en: `${baseUrl}/en/app-rescue/case-study`,
        },
      },
    },
    {
      url: `${baseUrl}/en/app-rescue/case-study`,
      lastModified: now,
      alternates: {
        languages: {
          ja: `${baseUrl}/ja/app-rescue/case-study`,
          en: `${baseUrl}/en/app-rescue/case-study`,
        },
      },
    },
    {
      url: `${baseUrl}/ja/app-rescue/sample-report`,
      lastModified: now,
      alternates: {
        languages: {
          ja: `${baseUrl}/ja/app-rescue/sample-report`,
          en: `${baseUrl}/en/app-rescue/sample-report`,
        },
      },
    },
    {
      url: `${baseUrl}/en/app-rescue/sample-report`,
      lastModified: now,
      alternates: {
        languages: {
          ja: `${baseUrl}/ja/app-rescue/sample-report`,
          en: `${baseUrl}/en/app-rescue/sample-report`,
        },
      },
    },
    {
      url: `${baseUrl}/ja/app-rescue/guides`,
      lastModified: now,
      alternates: {
        languages: {
          ja: `${baseUrl}/ja/app-rescue/guides`,
          en: `${baseUrl}/en/app-rescue/guides`,
        },
      },
    },
    {
      url: `${baseUrl}/en/app-rescue/guides`,
      lastModified: now,
      alternates: {
        languages: {
          ja: `${baseUrl}/ja/app-rescue/guides`,
          en: `${baseUrl}/en/app-rescue/guides`,
        },
      },
    },
    ...guideEntries,
    {
      url: `${baseUrl}/ja/local-funnels`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja/local-funnels`, en: `${baseUrl}/en/local-funnels` } },
    },
    {
      url: `${baseUrl}/en/local-funnels`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja/local-funnels`, en: `${baseUrl}/en/local-funnels` } },
    },
    {
      url: `${baseUrl}/ja/privacy-policy`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja/privacy-policy`, en: `${baseUrl}/en/privacy-policy` } },
    },
    {
      url: `${baseUrl}/en/privacy-policy`,
      lastModified: now,
      alternates: { languages: { ja: `${baseUrl}/ja/privacy-policy`, en: `${baseUrl}/en/privacy-policy` } },
    },
  ]
}
