import type { MetadataRoute } from 'next'

const baseUrl = 'https://www.openhealth.co.jp'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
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
