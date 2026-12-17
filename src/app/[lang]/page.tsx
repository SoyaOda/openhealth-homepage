import Image from 'next/image'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TrackedCtaLink from '@/components/TrackedCtaLink'
import { type Locale } from '@/lib/i18n'

export default async function Home(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const dict = await getDictionary(locale)
  const isJa = locale === 'ja'

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220] overflow-x-clip">
      <Header dict={dict} lang={locale} />

      <main className="flex-1">
        {/* 1. Architectural Hero Section */}
        <section className="relative bg-architectural-grid border-b border-slate-900/[0.08] pt-14 pb-20 lg:pt-20 lg:pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left 7 Cols: Authority Copy */}
              <div className="lg:col-span-7 min-w-0 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white border border-slate-900/[0.08] shadow-whisper">
                  <span className="h-2 w-2 rounded-full bg-[#175CD3]" />
                  <span className="font-mono text-xs font-semibold tracking-wider uppercase text-slate-700">
                    OPENHEALTH INC. · AI &amp; MOBILE ENGINEERING
                  </span>
                </div>

                <h1 className="text-[26px] sm:text-5xl lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.26] sm:leading-[1.22] text-[#0B1220] jp-phrase">
                  {isJa ? (
                    <>
                      医学研究の緻密さとAI開発基盤で、
                      <br className="hidden sm:inline" />
                      長く信頼されるソフトウェアを実装する。
                    </>
                  ) : (
                    <>
                      Clinical-grade rigor meets
                      <br className="hidden sm:inline" />
                      AI-native mobile engineering.
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-[#344054] leading-[1.75] max-w-2xl jp-phrase">
                  {isJa
                    ? '株式会社OpenHealthは、医師・AI研究者（医学博士）が開発を率いるソフトウェアエンジニアリング企業です。App Storeで公開・運用する自社プロダクト開発から、法人向けモバイルアプリの2027年4月規約対応・保守引き継ぎ（AppRescue）まで、確かな設計品質と圧倒的な速度で支援します。'
                    : 'OpenHealth Inc. is a software engineering company led by a physician-scientist (MD, Harvard MPH, Osaka Univ. AI PhD). We ship consumer iOS apps on the App Store and modernize business-critical enterprise mobile apps with automated AI verification.'}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    href={`/${locale}/app-rescue`}
                    className="inline-flex items-center justify-center gap-2 bg-[#175CD3] hover:bg-[#1849A9] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-colors"
                  >
                    <span>
                      {isJa
                        ? '法人アプリ改修・保守引き継ぎ（AppRescue）'
                        : 'Enterprise App Rescue (April 2027)'}
                    </span>
                    <span aria-hidden="true" className="font-mono">→</span>
                  </Link>
                  <Link
                    href={`/${locale}#products`}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0B1220] border border-slate-900/[0.12] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-colors"
                  >
                    <span>
                      {isJa ? '自社開発アプリ実績を見る' : 'View Shipped iOS Apps'}
                    </span>
                  </Link>
                </div>

                {/* Tabular Engineering Proof Metrics */}
                <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-900/[0.08] max-w-xl">
                  <div>
                    <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#0B1220] tnum">
                      iOS 27.1
                    </div>
                    <div className="text-xs text-[#667085] mt-0.5">
                      {isJa ? 'iPhone Duo / Tier 3 適合' : 'Foldable & Tier 3 Ready'}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#175CD3] tnum">
                      ¥0
                    </div>
                    <div className="text-xs text-[#667085] mt-0.5">
                      {isJa ? '事前コード診断・審査通過保証' : 'Upfront Audit · Pass Guarantee'}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#0B1220] tnum">
                      100%
                    </div>
                    <div className="text-xs text-[#667085] mt-0.5">
                      {isJa ? '自社企画〜ストア運用一貫体制' : 'In-House Design & Store Ops'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Engineering Console + Shipped App Stack */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-2xl bg-[#090D16] text-slate-100 border border-slate-900/15 shadow-device overflow-hidden">
                  {/* Console Header */}
                  <div className="px-4 py-3 bg-[#111827] border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                      <span className="ml-2 font-mono text-[11px] text-slate-400">
                        openhealth-verification-pipeline
                      </span>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-[#6EE7B7] bg-[#059669]/20 border border-[#059669]/40 px-2 py-0.5 rounded tnum">
                      ALL CHECKS PASSED
                    </span>
                  </div>

                  {/* Telemetry Rows */}
                  <div className="p-5 space-y-4 bg-obsidian-grid">
                    <div className="font-mono text-xs sm:text-[13px] space-y-2.5 text-slate-200">
                      <div className="flex items-center justify-between py-2 px-3.5 rounded-lg bg-white/[0.06] border border-white/10">
                        <span className="text-slate-200">Xcode 27.1 · Duo Layout</span>
                        <span className="text-[#6EE7B7] font-bold tnum">✓ 2007×2853 px</span>
                      </div>
                      <div className="flex items-center justify-between py-2 px-3.5 rounded-lg bg-white/[0.06] border border-white/10">
                        <span className="text-slate-200">Crease &amp; Occlusion Guard</span>
                        <span className="text-[#6EE7B7] font-bold">✓ reservedRegions</span>
                      </div>
                      <div className="flex items-center justify-between py-2 px-3.5 rounded-lg bg-white/[0.06] border border-white/10">
                        <span className="text-slate-200">Google Play 2027.04</span>
                        <span className="text-[#6EE7B7] font-bold">✓ Tier 3 Continuity</span>
                      </div>
                    </div>

                    {/* Shipped Live Apps Mini Proof Strip */}
                    <div className="pt-2 border-t border-white/10">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2.5">
                        {isJa ? 'App Store 公開・自社運用中プロダクト' : 'Live In-House App Store Products'}
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href="#products"
                          className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 transition-colors"
                        >
                          <Image
                            src="/assets/apps/plates-icon.jpg"
                            alt="Plates"
                            width={38}
                            height={38}
                            className="rounded-lg border border-white/10 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">Plates AI</div>
                            <div className="font-mono text-[10px] text-slate-400 tnum">iOS v2.7.1 · Live</div>
                          </div>
                        </a>
                        <a
                          href="#products"
                          className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 transition-colors"
                        >
                          <Image
                            src="/assets/apps/nennebiyori-icon.jpg"
                            alt="ねんねびより"
                            width={38}
                            height={38}
                            className="rounded-lg border border-white/10 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">
                              {isJa ? 'ねんねびより' : 'Nennebiyori'}
                            </div>
                            <div className="font-mono text-[10px] text-slate-400 tnum">iOS v1.3.1 · Live</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Flagship Urgent Enterprise Banner: AppRescue 2027 */}
        <section className="py-12 px-4 sm:px-6 bg-white border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto">
            <div className="rounded-2xl bg-[#090D16] text-white p-6 sm:p-9 border border-slate-900/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#FCA5A5] bg-[#DC2626]/20 border border-[#DC2626]/40 px-2.5 py-1 rounded-full tnum">
                  <span>● 2027年4月 両ストア強制期限対策</span>
                  <span>|</span>
                  <span>残り105日</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight jp-phrase">
                  {isJa
                    ? '他社開発・仕様書なしの「放置アプリ」を、両ストア審査通過まで費用0円で救済・保守引き継ぎ。'
                    : 'Zero-upfront enterprise app rescue for the April 2027 iPhone Duo & Google Play Tier 3 deadline.'}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed jp-phrase">
                  {isJa
                    ? '2027年4月以降、次回更新の提出にはiOS 27以降のSDKやGoogle PlayのTier 3大画面要件への対応が必要です。iPhone Duoのスクリーンショットが必須となるのは、iOS 27.1以降のSDKでビルドする場合です。事前コード診断0円・審査合格後の後払い保証・月額29,800円〜の定額保守への乗り換えを提供しています。'
                    : 'Starting April 2027, updates must meet the iOS 27 SDK or Google Play Tier 3 requirements. iPhone Duo screenshots are required only for apps built with the iOS 27.1 SDK or later. Free code triage, pay-only-on-approval guarantee, and ¥29,800/mo ongoing maintenance.'}
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href={`/${locale}/app-rescue`}
                  className="inline-flex items-center justify-center gap-2 bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>
                    {isJa ? 'AppRescue 詳細・無料診断へ' : 'Explore AppRescue 2027'}
                  </span>
                  <span aria-hidden="true" className="font-mono">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. In-House Shipped Products Showcase (Plates & ねんねびより) */}
        <section id="products" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#FAFAFC] border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12 space-y-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                IN-HOUSE PRODUCTS · APP STORE LIVE
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1220] jp-phrase">
                {isJa
                  ? '自社企画・開発・ストア運用プロダクト'
                  : 'Shipped & Operated In-House Products'}
              </h2>
              <p className="text-base text-[#344054] leading-relaxed jp-phrase">
                {isJa
                  ? 'UI/UX設計、AIモデル統合、Swiftネイティブ実装、App Store審査運用まで、すべて自社エンジニアリング体制で一貫して開発・継続運用しています。'
                  : 'Every layer—from human-centered UI/UX and multimodal AI integration to native Swift engineering and App Store compliance—is built and operated in-house.'}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Product 1: Plates (Balanced Horizontal Showcase Card) */}
              <div className="bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper overflow-hidden grid sm:grid-cols-12">
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <Image
                        src="/assets/apps/plates-icon.jpg"
                        alt="Plates: AI Calorie Tracker"
                        width={58}
                        height={58}
                        className="rounded-2xl border border-slate-900/[0.08] shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="inline-block font-mono text-[10px] font-bold text-[#059669] bg-[#059669]/[0.08] border border-[#059669]/20 px-2 py-0.5 rounded-full mb-1">
                          App Store 公開中 · v2.7.1
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1220] leading-snug">
                          Plates: AI Calorie Tracker
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-[#344054] leading-[1.75] jp-phrase">
                      {isJa
                        ? '食事を撮影するだけで、マルチモーダルAIがカロリーとPFC（タンパク質・脂質・炭水化物）バランスを即座に推定・構造化する栄養管理アプリ。毎日の記録摩擦を極限まで削ぎ落としたネイティブUIを実装。'
                        : 'Snap a meal photo to instantly estimate calories, protein, carbs, and fat via multimodal AI. Physician-led design focused on zero-friction daily nutrition logging.'}
                    </p>

                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px] font-medium text-slate-700">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70">SwiftUI Native</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70">Multimodal Vision AI</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70">EN / JA</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <TrackedCtaLink
                      href="https://apps.apple.com/jp/app/plates-ai-calorie-tracker/id6756692818"
                      eventName="home_product_plates_appstore"
                      className="inline-flex items-center justify-center gap-2 bg-[#0B1220] hover:bg-[#175CD3] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span>{isJa ? 'App Store で実物を見る' : 'View on App Store'}</span>
                      <span aria-hidden="true" className="font-mono">↗</span>
                    </TrackedCtaLink>
                  </div>
                </div>

                {/* Right 5 Cols: Full Uncropped Phone Stage */}
                <div className="sm:col-span-5 bg-[#F5F2EB] border-t sm:border-t-0 sm:border-l border-slate-900/[0.06] p-5 flex items-center justify-center">
                  <div className="w-[168px] rounded-[24px] bg-[#0B1220] p-2 shadow-device">
                    <Image
                      src="/assets/apps/plates-shot-1.png"
                      alt="Plates App UI Screenshot"
                      width={280}
                      height={606}
                      className="w-full h-auto rounded-[17px] block"
                    />
                  </div>
                </div>
              </div>

              {/* Product 2: ねんねびより (Balanced Horizontal Showcase Card) */}
              <div className="bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper overflow-hidden grid sm:grid-cols-12">
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <Image
                        src="/assets/apps/nennebiyori-icon.jpg"
                        alt="ねんねびより"
                        width={58}
                        height={58}
                        className="rounded-2xl border border-slate-900/[0.08] shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="inline-block font-mono text-[10px] font-bold text-[#059669] bg-[#059669]/[0.08] border border-[#059669]/20 px-2 py-0.5 rounded-full mb-1">
                          App Store 公開中 · v1.3.1
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1220] leading-snug">
                          {isJa ? 'ねんねびより' : 'Nennebiyori — Baby Sleep'}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-[#344054] leading-[1.75] jp-phrase">
                      {isJa
                        ? '赤ちゃんの月齢と起床時間から「次のお昼寝・夜の寝かしつけの目安時間帯」を見通しよく提示する育児支援アプリ。睡眠不足の保護者でも一目で把握できる高視認性タイポグラフィと静かなUI設計を徹底。'
                        : 'Estimates the optimal window for a baby’s next nap or bedtime based on age and wake-up rhythm, designed with calm, glanceable typography.'}
                    </p>

                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px] font-medium text-slate-700">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70">iOS Native</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70">Tabular Time UI</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70">Pediatric UX</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <TrackedCtaLink
                      href="https://apps.apple.com/jp/app/%E3%81%AD%E3%82%93%E3%81%AD%E3%81%B3%E3%82%88%E3%82%8A-%E8%B5%A4%E3%81%A1%E3%82%83%E3%82%93%E3%81%AE%E6%98%BC%E5%AF%9D-%E5%AF%9D%E3%81%8B%E3%81%97%E3%81%A4%E3%81%91%E6%99%82%E9%96%93/id6808071870"
                      eventName="home_product_nennebiyori_appstore"
                      className="inline-flex items-center justify-center gap-2 bg-[#0B1220] hover:bg-[#175CD3] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span>{isJa ? 'App Store で実物を見る' : 'View on App Store'}</span>
                      <span aria-hidden="true" className="font-mono">↗</span>
                    </TrackedCtaLink>
                  </div>
                </div>

                {/* Right 5 Cols: Full Uncropped Phone Stage */}
                <div className="sm:col-span-5 bg-[#EFEBF7] border-t sm:border-t-0 sm:border-l border-slate-900/[0.06] p-5 flex items-center justify-center">
                  <div className="w-[168px] rounded-[24px] bg-[#0B1220] p-2 shadow-device">
                    <Image
                      src="/assets/apps/nennebiyori-shot-1.png"
                      alt="ねんねびより App UI Screenshot"
                      width={280}
                      height={606}
                      className="w-full h-auto rounded-[17px] block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Three Engineering Domains (Architectural Bento Hairline Grid) */}
        <section id="capabilities" className="py-20 sm:py-24 px-4 sm:px-6 bg-white border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12 space-y-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                CAPABILITIES · ENGINEERING DOMAINS
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1220] jp-phrase">
                {isJa ? '3つの事業・エンジニアリング領域' : 'Three Core Engineering Domains'}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 rounded-2xl border border-slate-900/[0.09] divide-y md:divide-y-0 md:divide-x divide-slate-900/[0.09] bg-[#FAFAFC] overflow-hidden">
              <div className="p-8 space-y-4 bg-white">
                <div className="font-mono text-xs font-bold text-[#175CD3] tnum">
                  01 / APP RESCUE &amp; MAINTENANCE
                </div>
                <h3 className="text-xl font-extrabold text-[#0B1220] jp-phrase">
                  {isJa
                    ? '法人アプリ改修・保守引き継ぎ（AppRescue）'
                    : 'Enterprise App Rescue & Maintenance'}
                </h3>
                <p className="text-sm text-[#344054] leading-relaxed jp-phrase">
                  {isJa
                    ? '前開発会社との契約終了や仕様書不在で放置されたiOS/AndroidアプリをAIコード解析で高速引き継ぎ。2027年4月からのiOS 27 SDK・Google Play Tier 3の更新要件への対応を「審査通過まで費用0円」で完遂し、月額29,800円〜の定額保守へ移行します。'
                    : 'Takeover and modernization for legacy iOS/Android apps without documentation. Support for the April 2027 iOS 27 SDK and Google Play Tier 3 submission requirements backed by a zero-upfront approval guarantee.'}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/${locale}/app-rescue`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#175CD3] hover:underline"
                  >
                    <span>{isJa ? 'サービス詳細を見る →' : 'Learn more →'}</span>
                  </Link>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="font-mono text-xs font-bold text-[#175CD3] tnum">
                  02 / AI-NATIVE MOBILE &amp; WEB
                </div>
                <h3 className="text-xl font-extrabold text-[#0B1220] jp-phrase">
                  {isJa
                    ? 'AIネイティブ・モバイルソフトウェア開発'
                    : 'AI-Native Mobile & Web Software'}
                </h3>
                <p className="text-sm text-[#344054] leading-relaxed jp-phrase">
                  {isJa
                    ? 'Swift / Kotlin / Flutter / Next.js と最新のマルチモーダルAI・エージェント基盤を組み合わせ、企画検証からApp Store / Google Play本番運用まで少人数・高密度なアーキテクチャで高速に実装します。'
                    : 'End-to-end product engineering across Swift, Kotlin, Flutter, and Next.js powered by multimodal AI pipelines and automated visual/static verification.'}
                </p>
              </div>

              <div className="p-8 space-y-4">
                <div className="font-mono text-xs font-bold text-[#175CD3] tnum">
                  03 / CLINICAL &amp; HEALTHCARE DX
                </div>
                <h3 className="text-xl font-extrabold text-[#0B1220] jp-phrase">
                  {isJa
                    ? '医療・歯科・ヘルスケアDXシステム'
                    : 'Clinical & Healthcare DX Systems'}
                </h3>
                <p className="text-sm text-[#344054] leading-relaxed jp-phrase">
                  {isJa
                    ? '医師・医学博士（医療AI研究）としての臨床・研究知見を活かし、医療機関・歯科・美容クリニック・ヘルスケア事業者向けの業務システム、画像規格管理、患者導線ソフトウェアを設計・開発します。'
                    : 'Physician-led clinical workflow software, standardized medical photography tools, and patient engagement systems tailored for clinics and healthcare operators.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Leadership & Corporate Profile Table */}
        <section id="company" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#FAFAFC]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                COMPANY PROFILE · LEADERSHIP
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B1220]">
                {isJa ? '会社概要' : 'Corporate Profile'}
              </h2>
              <p className="text-sm sm:text-base text-[#344054] leading-relaxed jp-phrase">
                {isJa
                  ? '科学的根拠と再現性を重んじる医学研究の規律をソフトウェア開発プロセスに導入し、静的解析・自動UI検証・AIエージェント基盤によって高品質かつ透明性の高いシステム運用を実現します。'
                  : 'Bringing scientific reproducibility and automated verification to commercial software engineering.'}
              </p>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-900/[0.08] shadow-whisper overflow-hidden">
              <dl className="divide-y divide-slate-900/[0.08] text-sm">
                <div className="grid sm:grid-cols-3 gap-2 px-6 py-4">
                  <dt className="font-semibold text-[#667085]">{isJa ? '会社名' : 'Company Name'}</dt>
                  <dd className="sm:col-span-2 font-bold text-[#0B1220]">
                    {isJa ? '株式会社 OpenHealth（英文表記：OpenHealth Inc.）' : 'OpenHealth Inc. (株式会社 OpenHealth)'}
                  </dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 px-6 py-4">
                  <dt className="font-semibold text-[#667085]">{isJa ? '代表取締役' : 'Representative'}</dt>
                  <dd className="sm:col-span-2 text-[#0B1220] space-y-1">
                    <div className="font-bold">
                      {isJa ? '小田 惣也（Soya Oda, MD, MPH, PhD）' : 'Soya Oda, MD, MPH, PhD'}
                    </div>
                    <div className="text-xs text-[#667085] leading-relaxed">
                      {isJa
                        ? '医師 ／ 医学博士（大阪大学大学院医学系研究科 AI診断学） ／ 公衆衛生学修士（ハーバード大学公衆衛生大学院 MPH）'
                        : 'Physician · PhD in Medical AI (Osaka University) · MPH (Harvard T.H. Chan School of Public Health)'}
                    </div>
                  </dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 px-6 py-4">
                  <dt className="font-semibold text-[#667085]">{isJa ? '所在地' : 'Headquarters'}</dt>
                  <dd className="sm:col-span-2 text-[#0B1220]">{dict.company.address}</dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 px-6 py-4">
                  <dt className="font-semibold text-[#667085]">{isJa ? '事業内容' : 'Business Domains'}</dt>
                  <dd className="sm:col-span-2 text-[#0B1220] space-y-1">
                    <div>{isJa ? '1. モバイルアプリケーションの企画・開発・ストア運営' : '1. In-house mobile application design, engineering, and App Store operations'}</div>
                    <div>{isJa ? '2. 法人向けモバイルアプリOS適合改修・保守引き継ぎ（AppRescue）' : '2. Enterprise mobile app OS compliance modernization & maintenance takeover (AppRescue)'}</div>
                    <div>{isJa ? '3. 医療・ヘルスケア領域のAI・DXソフトウェア開発' : '3. Healthcare & clinical AI software engineering'}</div>
                  </dd>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 px-6 py-4">
                  <dt className="font-semibold text-[#667085]">{isJa ? 'お問い合わせ' : 'Contact'}</dt>
                  <dd className="sm:col-span-2 font-mono text-[#175CD3]">
                    <a href="mailto:info@openhealth.co.jp" className="hover:underline">
                      info@openhealth.co.jp
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
