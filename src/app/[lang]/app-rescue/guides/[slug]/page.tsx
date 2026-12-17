import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GuideInlineChecker from '@/components/app-rescue/GuideInlineChecker'
import { i18n, type Locale } from '@/lib/i18n'
import {
  APP_RESCUE_GUIDE_SLUGS,
  getAllAppRescueGuides,
  getAppRescueGuideBySlug,
} from '@/lib/appRescueGuides'

export const dynamicParams = false

export async function generateStaticParams() {
  return i18n.locales.flatMap((lang) =>
    APP_RESCUE_GUIDE_SLUGS.map((slug) => ({
      lang,
      slug,
    }))
  )
}

export async function generateMetadata(props: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await props.params
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const guide = getAppRescueGuideBySlug(slug)
  if (!guide) {
    return {}
  }
  const content = guide[locale]
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/${locale}/app-rescue/guides/${guide.slug}`,
      languages: {
        ja: `/ja/app-rescue/guides/${guide.slug}`,
        en: `/en/app-rescue/guides/${guide.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: `https://www.openhealth.co.jp/${locale}/app-rescue/guides/${guide.slug}`,
      title: content.metaTitle,
      description: content.metaDescription,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  }
}

export default async function AppRescueGuideArticlePage(props: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await props.params
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const guide = getAppRescueGuideBySlug(slug)
  if (!guide) {
    notFound()
  }

  const dict = await getDictionary(locale)
  const isJa = locale === 'ja'
  const content = guide[locale]
  const relatedGuides = getAllAppRescueGuides().filter((g) => g.slug !== guide.slug)
  const authorLabel =
    content.authorAttribution ??
    (isJa
      ? '監修・執筆：自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）'
      : 'Authored by OpenHealth Inc. Mobile Engineering (Representative Director: Soya Oda, PhD)')

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: content.title,
        description: content.metaDescription,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        inLanguage: locale,
        mainEntityOfPage: `https://www.openhealth.co.jp/${locale}/app-rescue/guides/${guide.slug}`,
        author: {
          '@type': 'Organization',
          name:
            guide.slug === 'clinic-dental-pharmacy-app-rescue'
              ? '株式会社OpenHealth（代表取締役・医師・医学博士 小田 惣也）'
              : '株式会社OpenHealth（AppRescueエンジニアリングチーム・代表取締役 博士 小田 惣也）',
          url: 'https://www.openhealth.co.jp',
        },
        publisher: {
          '@type': 'Organization',
          name: '株式会社OpenHealth',
          url: 'https://www.openhealth.co.jp',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Header dict={dict} lang={locale} />

      <main className="flex-1">
        {/* Obsidian Technical Article Hero */}
        <section className="bg-[#090D16] text-white border-b border-white/10 py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-5">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
            >
              <Link href={`/${locale}/app-rescue`} className="hover:text-white transition-colors">
                AppRescue 2027
              </Link>
              <span className="text-slate-600">/</span>
              <Link
                href={`/${locale}/app-rescue/guides`}
                className="hover:text-white transition-colors"
              >
                {isJa ? '技術復旧ガイド一覧' : 'Engineering Guides'}
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-[#6EE7B7] font-semibold tnum">GUIDE {guide.order}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] font-bold text-[#6EE7B7] bg-[#059669]/25 border border-[#34D399]/40 px-2.5 py-0.5 rounded-full">
                {content.badge}
              </span>
              <span className="font-mono text-xs text-slate-400 tnum">
                {isJa
                  ? `公開・検証更新: ${guide.updatedAt} · 読了目安 ${guide.readingMinutes}分`
                  : `Updated ${guide.updatedAt} · ${guide.readingMinutes} min read`}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] leading-[1.3] max-w-4xl jp-phrase">
              {content.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-[1.8] max-w-4xl jp-phrase">
              {content.summary}
            </p>

            {/* Technical Tags & Author Attribution */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 text-xs text-slate-300">
              <div className="jp-phrase">{authorLabel}</div>
              <div className="flex flex-wrap gap-1.5">
                {guide.targetTags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-slate-200 bg-white/[0.07] border border-white/15 px-2 py-0.5 rounded tnum"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Editorial & Sticky Conversion Architecture */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-slate-900/[0.08]">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 Cols: Deep Technical Content */}
            <article className="lg:col-span-8 min-w-0 space-y-10">
              {/* Executive Key Takeaways */}
              <div className="bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#175CD3] whitespace-nowrap">
                    {isJa ? 'EXECUTIVE SUMMARY · 要点整理' : 'EXECUTIVE SUMMARY'}
                  </span>
                  <span className="font-mono text-[11px] text-[#059669] font-semibold whitespace-nowrap">
                    {isJa ? '社内稟議・技術共有用' : 'Engineering Brief'}
                  </span>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-[#0B1220] leading-[1.75]">
                  {content.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-extrabold text-[#175CD3] bg-[#EFF6FF] border border-[#175CD3]/25 px-2 py-0.5 rounded shrink-0 mt-0.5 tnum">
                        0{idx + 1}
                      </span>
                      <span className="jp-phrase">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inline 3-Second Live App Store Metadata Checker */}
              <GuideInlineChecker lang={locale} />

              {/* Technical Sections */}
              {content.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper p-6 sm:p-8 space-y-4"
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                    {sec.eyebrow}
                  </div>
                  <h2 className="text-lg sm:text-2xl font-extrabold tracking-[-0.015em] leading-[1.35] text-[#0B1220] jp-phrase">
                    {sec.heading}
                  </h2>

                  <div className="space-y-3.5 text-xs sm:text-[15px] text-[#344054] leading-[1.85]">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx} className="jp-phrase">
                        {p}
                      </p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-2 space-y-2 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08] p-4 sm:p-5 text-xs sm:text-sm text-[#0B1220]">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-[1.75]">
                          <span className="font-mono text-xs font-bold text-[#175CD3] mt-0.5">
                            ▪
                          </span>
                          <span className="jp-phrase">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.codeBlock && (
                    <div className="mt-4 rounded-xl bg-[#090D16] text-slate-200 border border-slate-800 overflow-hidden font-mono text-xs">
                      <div className="px-4 py-2.5 bg-[#111827] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#6EE7B7]">
                          {sec.codeBlock.label}
                        </span>
                        <span className="text-[10px] uppercase text-slate-400">
                          {sec.codeBlock.language}
                        </span>
                      </div>
                      <pre className="p-4 sm:p-5 overflow-x-auto leading-[1.7] text-[11px] sm:text-xs text-slate-200 tnum">
                        <code>{sec.codeBlock.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}

              {/* Actionable 5-Point Engineering Checklist */}
              <section
                id="verification-checklist"
                className="scroll-mt-24 bg-white rounded-2xl border-2 border-[#059669]/40 shadow-whisper p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-1.5">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#059669]">
                    {isJa
                      ? 'ACCEPTANCE VERIFICATION · 14項目ストア適合・検収確認表 準拠'
                      : 'ACCEPTANCE VERIFICATION · 14-POINT STORE CHECKLIST'}
                  </div>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-[#0B1220] jp-phrase">
                    {content.checklistTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475467] leading-relaxed jp-phrase">
                    {isJa
                      ? '当社のSTEP 2改修では、Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収を実施し、下記を含む全証跡とストア審査承認を確認いただいた後にのみご請求いたします。'
                      : 'Every AppRescue engagement is verified against our 14-point checklist using Xcode 27 / Android official simulators & emulators plus cloud real-device environments (Remote TestKit, etc.) prior to post-approval billing.'}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {content.checklist.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08] flex items-start gap-3 text-xs sm:text-sm text-[#0B1220]"
                    >
                      <span className="font-mono text-[11px] font-extrabold text-[#059669] bg-[#ECFDF5] border border-[#059669]/30 px-2 py-0.5 rounded shrink-0 mt-0.5 tnum">
                        ✓ 0{idx + 1}
                      </span>
                      <span className="leading-[1.7] jp-phrase">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/[0.08]">
                  <Link
                    href={`/${locale}/app-rescue/sample-report`}
                    className="text-xs sm:text-sm font-bold text-[#059669] hover:underline"
                  >
                    {isJa
                      ? '無料で届く一次コード診断書＆14項目ストア適合・検収確認表の実物見本を見る →'
                      : 'View Sample STEP 1 Audit Report & Full 14-Point Acceptance Checklist →'}
                  </Link>
                </div>
              </section>

              {/* Article-Specific Technical FAQ */}
              <section id="faq" className="scroll-mt-24 space-y-4">
                <div className="space-y-1">
                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                    FREQUENTLY ASKED TECHNICAL QUESTIONS
                  </div>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-[#0B1220] jp-phrase">
                    {isJa ? '本要件に関するよくあるご質問' : 'Frequently Asked Questions'}
                  </h2>
                </div>

                <div className="space-y-3">
                  {content.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl p-5 sm:p-6 border border-slate-900/[0.08]"
                    >
                      <h3 className="font-extrabold text-sm sm:text-base text-[#0B1220] jp-phrase">
                        Q. {faq.question}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#344054] mt-2 leading-[1.8] jp-phrase">
                        A. {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bottom In-Article High-Trust Conversion Box */}
              <div className="rounded-2xl bg-[#090D16] text-white border border-slate-800 p-6 sm:p-8 space-y-5">
                <div className="space-y-2">
                  <span className="inline-block font-mono text-[11px] font-bold text-[#6EE7B7] bg-[#059669]/25 border border-[#34D399]/40 px-2.5 py-0.5 rounded-full">
                    {isJa
                      ? 'Zoom商談不要・メール＆ドキュメント完結 · 審査承認まで着手金0円'
                      : 'Zero-Zoom Async Completion · ¥0 Upfront Until Store Approved'}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-extrabold leading-snug jp-phrase">
                    {isJa
                      ? '貴社アプリ（または顧客アプリ）の公開メタデータ照合・0円一次コード静的診断'
                      : 'Run an Instant Metadata Check or Request ¥0 Static Code Triage'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-[1.8] jp-phrase">
                    {isJa
                      ? '営業電話やヒアリング会議は不要です。「ストアURLのみでの前任引継テンプレ・白ラベル提案PDF（0円）→ 署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → 着手金0円・ストア審査承認後の検収後払い（保守12ヶ月セット時 iOS初期 98,000円〜・両OS初期 248,000円〜／単発時 iOS 198,000円〜・両OS 398,000円〜・税別）」までメール完結します。'
                      : 'Complete the entire diagnostic and rescue flow asynchronously: URL-only handover checklist or white-label agency PDF (¥0) → 1-way Confidentiality Pledge PDF + ¥0 static repo triage → ¥0-upfront post-approval billing (bundle initial from ¥98,000 iOS / spot from ¥198,000).'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${locale}/app-rescue#live-checker`}
                    className="inline-flex items-center justify-center bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors"
                  >
                    {isJa
                      ? '3秒セルフチェック（App Store即時照合） →'
                      : '3-Sec Live App Store Metadata Inspector →'}
                  </Link>
                  <Link
                    href={`/${locale}/app-rescue#diagnosis`}
                    className="inline-flex items-center justify-center bg-white text-[#0B1220] hover:bg-slate-100 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors"
                  >
                    {isJa
                      ? '無料1枚リスク診断・一次確認を申し込む'
                      : 'Request Free 1-Page Risk Audit'}
                  </Link>
                  <Link
                    href={`/${locale}/app-rescue/sample-report`}
                    className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm px-4 py-3.5 rounded-xl transition-colors"
                  >
                    {isJa ? '診断書＆14項目検収表の見本' : 'Sample Audit & 14-Point Checklist'}
                  </Link>
                </div>
              </div>
            </article>

            {/* Right 4 Cols: Sticky TOC & Zero-Zoom Async Sidebar */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              {/* TOC Card */}
              <div className="bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper p-5 space-y-3">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                  {isJa ? 'ON THIS PAGE · 目次' : 'ON THIS PAGE'}
                </div>
                <ul className="space-y-2 text-xs font-semibold text-[#344054]">
                  {content.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block hover:text-[#175CD3] transition-colors leading-snug jp-phrase"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#verification-checklist"
                      className="block hover:text-[#175CD3] transition-colors leading-snug jp-phrase"
                    >
                      {content.checklistTitle}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="block hover:text-[#175CD3] transition-colors leading-snug"
                    >
                      {isJa ? 'よくあるご質問（FAQ）' : 'Technical FAQ'}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Zero-Zoom Async Conversion Card */}
              <div className="bg-white rounded-2xl border-2 border-[#175CD3] shadow-whisper p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#059669]/25 px-2.5 py-0.5 rounded-full">
                    {isJa ? '事前調査 ¥0' : '¥0 TRIAGE'}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#175CD3]">
                    {isJa ? 'Zoom商談不要' : 'Zero-Zoom Async'}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-[#0B1220] leading-snug jp-phrase">
                  {isJa
                    ? '仕様書なし・他社開発アプリの2027年4月対応を一括代行'
                    : 'Turnkey April 2027 Compliance for Legacy Apps'}
                </h3>

                <ul className="space-y-2 text-xs text-[#344054] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#059669]">✓</span>
                    <span className="jp-phrase tnum">
                      {isJa
                        ? 'ストアURLのみで前任引継テンプレ／制作会社様向け白ラベル提案PDFを0円送付'
                        : 'Free URL-only handover checklist or white-label agency client PDF'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#059669]">✓</span>
                    <span className="jp-phrase">
                      {isJa
                        ? '署名不要の差し入れ型機密保持誓約書PDF＋ローカル静的解析（外部AI送信ゼロ）'
                        : '1-way Confidentiality Pledge PDF + 100% local static triage'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#059669]">✓</span>
                    <span className="jp-phrase tnum">
                      {isJa
                        ? '着手金0円・14項目検収＆審査承認後の後払い（保守セット初期 9.8万円〜／単発19.8万円〜）'
                        : '¥0 upfront · post-approval billing (bundle initial from ¥98k / spot ¥198k)'}
                    </span>
                  </li>
                </ul>

                <div className="space-y-2 pt-1">
                  <Link
                    href={`/${locale}/app-rescue#live-checker`}
                    className="w-full inline-flex items-center justify-center bg-[#090D16] hover:bg-[#1E293B] text-white font-bold text-xs px-4 py-3 rounded-xl transition-colors"
                  >
                    {isJa
                      ? '3秒セルフチェック（App Store照合） →'
                      : '3-Sec Live Metadata Inspector →'}
                  </Link>
                  <Link
                    href={`/${locale}/app-rescue#diagnosis`}
                    className="w-full inline-flex items-center justify-center bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs px-4 py-3 rounded-xl transition-colors"
                  >
                    {isJa
                      ? '無料1枚リスク診断を申し込む →'
                      : 'Request Free 1-Page Risk Audit →'}
                  </Link>
                  <Link
                    href={`/${locale}/app-rescue/sample-report`}
                    className="w-full inline-flex items-center justify-center border border-slate-300 hover:bg-slate-50 text-[#0B1220] font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                  >
                    {isJa ? '診断書＆14項目検収表の実物見本' : 'View Sample Report & Checklist'}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Internal SEO Cross-Links: Other 9 Technical Guides */}
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                  RELATED ENGINEERING GUIDES
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] mt-1 jp-phrase">
                  {isJa
                    ? 'あわせて確認したい2027年春・4月ストア適合＆引き継ぎガイド'
                    : 'Related Spring & April 2027 Compliance Guides'}
                </h2>
              </div>
              <Link
                href={`/${locale}/app-rescue/guides`}
                className="text-xs sm:text-sm font-bold text-[#175CD3] hover:underline"
              >
                {isJa ? '技術ガイド一覧（全10本）へ →' : 'View All 10 Guides →'}
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {relatedGuides.map((rg) => {
                const rc = rg[locale]
                return (
                  <Link
                    key={rg.slug}
                    href={`/${locale}/app-rescue/guides/${rg.slug}`}
                    className="group rounded-2xl p-5 bg-[#FAFAFC] border border-slate-900/[0.08] hover:border-[#175CD3]/50 hover:bg-white transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-bold text-[#175CD3] tnum">GUIDE {rg.order}</span>
                      <span className="text-[#667085] tnum">
                        {isJa ? `${rg.readingMinutes}分` : `${rg.readingMinutes} min`}
                      </span>
                    </div>
                    <div className="font-extrabold text-sm sm:text-base text-[#0B1220] group-hover:text-[#175CD3] transition-colors leading-snug jp-phrase">
                      {rc.title}
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
