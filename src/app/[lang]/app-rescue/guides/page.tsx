import type { Metadata } from 'next'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GuideInlineChecker from '@/components/app-rescue/GuideInlineChecker'
import { type Locale } from '@/lib/i18n'
import { getAllAppRescueGuides, type AppRescueGuideLocaleContent } from '@/lib/appRescueGuides'

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await props.params
  const isJa = lang !== 'en'
  return {
    title: isJa
      ? '2027年春・4月 iOS / Android アプリ審査ブロック・保守引き継ぎ技術ガイド一覧 | AppRescue 2027'
      : 'Spring & April 2027 iOS / Android Compliance & Legacy Takeover Engineering Guides | AppRescue 2027',
    description: isJa
      ? 'ITMS-90068（MinimumOSVersion 15.0）、iOS 27 SDK・iPhone Duo（669pt論理高・UIScene）、Google Play Tier 3（Adaptive ready）、仕様書なし放置アプリ引き継ぎ、ホワイトラベル複数アプリ一括SDK移行、クリニック診察券アプリ復旧、Web制作会社黒子OEM、AdMob・StoreKit開閉検収、秘密鍵非共有ストア権限委託の実務復旧ガイド全10本。'
      : 'Ten in-depth B2B mobile engineering guides covering ITMS-90068, iOS 27 SDK & iPhone Duo 669pt layouts, Google Play Tier 3, undocumented legacy handovers, white-label multi-app fastlane migration, clinic patient-card rescue, Web agency OEM, AdMob/StoreKit QA, and zero-password store role delegation.',
    alternates: {
      canonical: `/${lang}/app-rescue/guides`,
      languages: {
        ja: '/ja/app-rescue/guides',
        en: '/en/app-rescue/guides',
      },
    },
  }
}

function severityPillStyle(severity: AppRescueGuideLocaleContent['severity']): string {
  switch (severity) {
    case 'crimson':
      return 'text-[#DC2626] bg-[#FEF2F2] border-[#DC2626]/30'
    case 'cobalt':
      return 'text-[#175CD3] bg-[#EFF6FF] border-[#175CD3]/30'
    case 'emerald':
      return 'text-[#059669] bg-[#ECFDF5] border-[#059669]/30'
  }
}

export default async function AppRescueGuidesHubPage(props: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await props.params
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const dict = await getDictionary(locale)
  const isJa = locale === 'ja'
  const guides = getAllAppRescueGuides()

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isJa
      ? 'AppRescue 2027 技術復旧・ストア適合エンジニアリングガイド一覧'
      : 'AppRescue 2027 Mobile Compliance & Legacy Recovery Engineering Guides',
    url: `https://www.openhealth.co.jp/${locale}/app-rescue/guides`,
    publisher: {
      '@type': 'Organization',
      name: '株式会社OpenHealth',
      url: 'https://www.openhealth.co.jp',
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: guides.map((g, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `https://www.openhealth.co.jp/${locale}/app-rescue/guides/${g.slug}`,
        name: g[locale].title,
      })),
    },
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Header dict={dict} lang={locale} />

      <main className="flex-1">
        {/* Obsidian Technical Hub Header */}
        <section className="bg-[#090D16] text-white border-b border-white/10 py-14 sm:py-18 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <Link
                href={`/${locale}/app-rescue`}
                className="font-mono text-slate-400 hover:text-white transition-colors"
              >
                AppRescue 2027
              </Link>
              <span className="font-mono text-slate-600">/</span>
              <span className="font-mono text-[#6EE7B7] font-semibold">
                {isJa ? '技術復旧ガイド一覧（全10本）' : 'Engineering Guides (10 Articles)'}
              </span>
            </div>

            <div className="max-w-4xl space-y-4">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[11px] text-slate-200">
                <span className="h-2 w-2 rounded-full bg-[#059669]" />
                <span>
                  {isJa
                    ? 'OPENHEALTH ENGINEERING KNOWLEDGE BASE · 2026.09 – 2027.04 STORE GATES'
                    : 'OPENHEALTH ENGINEERING KNOWLEDGE BASE · 2026.09 – 2027.04 STORE GATES'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] leading-[1.28] jp-phrase">
                {isJa
                  ? '仕様書なし・放置アプリの「2027年春・4月 ストア更新ブロック」技術復旧ガイド'
                  : 'Engineering Playbooks for Spring & April 2027 Mobile Store Compliance'}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-[1.8] jp-phrase">
                {isJa
                  ? '自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）が、法人向け放置iOS/Androidアプリの引き継ぎ・再提出時に直面する技術ゲートと業種・OEM・セキュリティ運用実務（全10本）を体系化しました。情報システム部門での影響調査や社内稟議資料としてご活用ください。'
                  : 'Authored by OpenHealth Inc. (led by Soya Oda, PhD—shipping first-party iOS apps such as Plates), these ten technical guides document exact compiler errors, layout regressions, multi-app OEM automation, and least-privilege handover procedures ahead of the Spring and April 2027 Apple & Google Play submission gates.'}
              </p>
            </div>

            {/* Quick Self-Serve & Async Diagnostic Tool Strip */}
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/app-rescue#live-checker`}
                className="inline-flex items-center gap-2 bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>
                  {isJa
                    ? '3秒セルフチェック：公開App Storeメタデータを即時照合 →'
                    : '3-Second Live App Store Metadata Check →'}
                </span>
              </Link>
              <Link
                href={`/${locale}/app-rescue#diagnosis`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>
                  {isJa
                    ? 'Zoom商談不要・0円一次コード静的診断を申し込む'
                    : 'Request Zero-Zoom ¥0 Static Code Triage'}
                </span>
              </Link>
              <Link
                href={`/${locale}/app-rescue/sample-report`}
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white/[0.06] border border-white/15 text-slate-200 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
              >
                <span>
                  {isJa
                    ? '無料診断書＆14項目ストア適合・検収確認表の見本'
                    : 'View Sample Audit & 14-Point Checklist'}
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 10 Technical Guides Architectural List */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 bg-architectural-grid border-b border-slate-900/[0.08]">
          <div className="max-w-6xl mx-auto space-y-8">
            <GuideInlineChecker lang={locale} />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-1">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                  TECHNICAL GUIDE INDEX · 01 — 10
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] mt-1 jp-phrase">
                  {isJa
                    ? 'エラーコード・OS要件・業種OEM別の実務復旧ガイド（全10本）'
                    : 'All 10 Error-Code, Store-Gate & Enterprise Handover Guides'}
                </h2>
              </div>
              <div className="font-mono text-xs text-[#667085] tnum">
                {isJa
                  ? '検収基準：公式シミュレータ＋クラウド実機14項目検収'
                  : 'Verified via Official Simulator + Cloud Device 14-Point Checklist'}
              </div>
            </div>

            <div className="grid gap-5">
              {guides.map((guide) => {
                const content = guide[locale]
                return (
                  <article
                    key={guide.slug}
                    className="bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper p-6 sm:p-8 transition-colors hover:border-[#175CD3]/50"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      <div className="space-y-3.5 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-extrabold text-[#0B1220] bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded tnum">
                            GUIDE {guide.order}
                          </span>
                          <span
                            className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded border ${severityPillStyle(
                              content.severity
                            )}`}
                          >
                            {content.badge}
                          </span>
                          <span className="font-mono text-xs text-[#667085] tnum">
                            {isJa ? `読了目安 ${guide.readingMinutes}分` : `${guide.readingMinutes} min read`}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-2xl font-extrabold tracking-[-0.015em] leading-[1.35] text-[#0B1220] jp-phrase">
                          <Link
                            href={`/${locale}/app-rescue/guides/${guide.slug}`}
                            className="hover:text-[#175CD3] transition-colors"
                          >
                            {content.title}
                          </Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-[#344054] leading-[1.8] jp-phrase">
                          {content.summary}
                        </p>

                        <div className="pt-1 flex flex-wrap gap-2">
                          {guide.targetTags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] font-medium text-[#344054] bg-[#FAFAFC] border border-slate-900/[0.08] px-2.5 py-0.5 rounded tnum"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:self-center shrink-0">
                        <Link
                          href={`/${locale}/app-rescue/guides/${guide.slug}`}
                          className="inline-flex items-center justify-center gap-1.5 bg-[#0B1220] hover:bg-[#175CD3] text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap"
                        >
                          <span>{isJa ? '技術ガイド全文を読む' : 'Read Technical Guide'}</span>
                          <span aria-hidden="true" className="font-mono">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Zero-Zoom Async Conversion Strip */}
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto rounded-2xl bg-[#090D16] text-white border border-slate-800 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#6EE7B7] bg-[#059669]/20 border border-[#34D399]/35 px-3 py-1 rounded-full">
                <span>
                  {isJa
                    ? 'ZERO-ZOOM ASYNC WORKFLOW · 営業電話・オンライン会議一切不要'
                    : 'ZERO-ZOOM ASYNC WORKFLOW · 100% WRITTEN & DOCUMENT-DRIVEN'}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug jp-phrase">
                {isJa
                  ? '社内での原因切り分けが難しい場合は、Zoom商談不要の「0円一次コード静的診断」をご活用ください'
                  : 'Need Deterministic Triage? Use Our Zero-Zoom ¥0 Static Repository Audit'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-[1.8] jp-phrase">
                {isJa
                  ? 'ストアURLのみでの前任引継チェックリスト・OEM白ラベル診断PDF（0円）→ 署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収 → 着手金0円・ストア審査承認後の検収後払い（保守12ヶ月セット時 iOS初期 98,000円〜・両OS初期 248,000円〜／単発時 iOS 198,000円〜・両OS 398,000円〜・税別）までメール完結で対応します。'
                  : 'Pre-signed 1-way Confidentiality Pledge PDF + ¥0 local static code triage → 14-point verification on Xcode 27 / Android official simulators & emulators plus cloud real-device environments (Remote TestKit, etc.) → post-approval billing.'}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href={`/${locale}/app-rescue#live-checker`}
                className="inline-flex items-center justify-center bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors text-center"
              >
                {isJa ? '3秒公開メタデータ照合を試す →' : 'Run 3-Sec Live Metadata Check →'}
              </Link>
              <Link
                href={`/${locale}/app-rescue#diagnosis`}
                className="inline-flex items-center justify-center bg-white text-[#0B1220] hover:bg-slate-100 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors text-center"
              >
                {isJa ? '無料1枚リスク診断を申し込む' : 'Request Free 1-Page Risk Audit'}
              </Link>
              <Link
                href={`/${locale}/app-rescue/sample-report`}
                className="inline-flex items-center justify-center text-xs font-bold text-[#6EE7B7] hover:underline pt-1 text-center"
              >
                {isJa
                  ? '無料診断書＆14項目ストア適合・検収確認表の見本を見る →'
                  : 'View Sample Report & 14-Point Checklist →'}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
