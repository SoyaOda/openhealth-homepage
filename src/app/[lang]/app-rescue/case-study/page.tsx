import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { type Locale } from '@/lib/i18n'
import { getAllAppRescueGuides } from '@/lib/appRescueGuides'

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await props.params
  const isJa = lang !== 'en'
  return {
    title: isJa
      ? '2027年春・4月 iOS 27 SDK / iPhone Duo / Google Play Tier 3 技術移行ケーススタディ | OpenHealth AppRescue'
      : 'April 2027 iOS 27 SDK, iPhone Duo & Google Play Tier 3 Engineering Case Study | OpenHealth AppRescue',
    description: isJa
      ? '仕様書なし・数年未更新のiOS/Androidアプリを、MinimumOSVersion 15 (ITMS-90068)・iOS 27 SDK (iPhone Duo 669pt展開UI)・Google Play Tier 3へ最短5営業日で適合させる技術アーキテクチャと検証フローを公開。'
      : 'Technical architecture and static triage methodology for migrating undocumented iOS and Android apps to April 2027 Apple & Google Play compliance.',
    alternates: {
      canonical: `/${lang}/app-rescue/case-study`,
      languages: {
        ja: '/ja/app-rescue/case-study',
        en: '/en/app-rescue/case-study',
      },
    },
  }
}

export default async function AppRescueCaseStudyPage(props: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await props.params
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const dict = await getDictionary(locale)
  const isJa = locale === 'ja'
  const guides = getAllAppRescueGuides()

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline:
      '仕様書なし・他社開発レガシーアプリの「2027年春・4月 両ストア新要件」技術移行リファレンス（ITMS-90068 / iPhone Duo 669pt / Google Play Tier 3）',
    author: {
      '@type': 'Organization',
      name: '株式会社OpenHealth',
      url: 'https://www.openhealth.co.jp',
    },
    publisher: {
      '@type': 'Organization',
      name: '株式会社OpenHealth',
    },
    datePublished: '2026-12-16',
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }}
      />
      <Header dict={dict} lang={locale} />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-[#090D16] text-white border-b border-white/10 py-14 sm:py-18 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] font-bold text-[#6EE7B7] bg-[#059669]/25 border border-[#34D399]/40 px-2.5 py-0.5 rounded-full">
                ENGINEERING ARCHITECTURE &amp; VERIFICATION NOTE
              </span>
              <span className="font-mono text-xs text-slate-400">
                Xcode 27.1 · ITMS-90068 · Google Play Tier 3
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] leading-[1.3] jp-phrase">
              {isJa
                ? '仕様書なし・他社開発レガシーアプリの「2027年春・4月 両ストア新要件」技術移行リファレンス'
                : 'Engineering Reference: Migrating Legacy Mobile Apps to Spring & April 2027 Store Gates'}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-[1.8] max-w-4xl jp-phrase">
              {isJa
                ? '本稿では、株式会社OpenHealth（AppRescueエンジニアリングチーム）が他社開発の放置iOS/Androidアプリを引き継ぐ際に実行している「静的コードトリアージ（STEP 1）」から「Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収（STEP 2）」までの技術工程を公開します。Zoom商談不要・メール＆ドキュメント完結での社内稟議・情報システム部門・委託元システム会社様での技術妥当性確認にご活用ください。'
                : 'How OpenHealth’s Zero-Zoom async engineering pipeline audits, modernizes, and verifies undocumented legacy iOS and Android codebases via official simulators & cloud device environments without sending client source code to consumer AI models.'}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/app-rescue`}
                className="inline-flex items-center gap-1.5 bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>← AppRescue サービス概要・無料照合へ戻る</span>
              </Link>
              <Link
                href={`/${locale}/app-rescue/sample-report`}
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>無料診断書＆14項目ストア適合・検収確認表の見本 →</span>
              </Link>
              <Link
                href={`/${locale}/app-rescue/guides`}
                className="inline-flex items-center gap-1.5 bg-white/[0.06] hover:bg-white/12 border border-white/15 text-slate-200 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
              >
                <span>技術復旧ガイド一覧（全10本） →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 1: The 3 Concrete Compiler & Store Gates */}
        <section className="py-16 px-4 sm:px-6 bg-white border-b border-slate-900/[0.08]">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                01 / THREE TECHNICAL GATES (2026.09 – 2027.04)
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B1220] jp-phrase">
                単なる「画面サイズ変更」ではない、3段階のビルド・提出ブロック要因
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <div className="rounded-2xl p-6 bg-[#FAFAFC] border border-slate-900/[0.09] space-y-3">
                <span className="inline-block font-mono text-[11px] font-bold text-[#DC2626] bg-[#FEF2F2] border border-[#DC2626]/30 px-2.5 py-0.5 rounded-md">
                  GATE A · 現在すでに適用中 / 2027年春強化
                </span>
                <h3 className="text-base font-extrabold text-[#0B1220]">
                  MinimumOSVersion 下限エラー（ITMS-90068）
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#344054] leading-[1.75] jp-phrase">
                  App Store Connectは2026年9月9日より <code className="font-mono font-semibold text-[#0B1220]">IPHONEOS_DEPLOYMENT_TARGET &lt; 13.0</code> のビルド提出を拒否しており、2027年春からは <code className="font-mono font-semibold text-[#0B1220]">15.0以上</code> が必須となります。旧ターゲットを引き上げると、古いCocoaPods依存や非推奨API（旧AppDelegateライフサイクル等）のリンクエラーが連鎖するため、依存グラフの順序だった更新が必要です。
                </p>
              </div>

              <div className="rounded-2xl p-6 bg-[#FAFAFC] border border-slate-900/[0.09] space-y-3">
                <span className="inline-block font-mono text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-md">
                  GATE B · 2027年4月〜 Apple
                </span>
                <h3 className="text-base font-extrabold text-[#0B1220]">
                  iOS 27+ SDK 再ビルドによる黒帯解除と 669pt 崩壊
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#344054] leading-[1.75] jp-phrase">
                  旧SDKアプリは iPhone Duo（展開7.6型）上でシステム側が左右に黒帯を付けて保護していますが、Xcode 27 / iOS 27+ SDK で再ビルドすると保護が外れフルスクリーン展開されます。このとき論理縦幅が <code className="font-mono font-semibold text-[#0B1220]">669pt</code>（iPhone SE相当の低さ）になるため、<code className="font-mono">UIScrollView</code> 未格納の固定座標ボタンが画面下へ見切れ、中央ヒンジ領域にバーコードやモーダルが重なります。
                </p>
              </div>

              <div className="rounded-2xl p-6 bg-[#FAFAFC] border border-slate-900/[0.09] space-y-3">
                <span className="inline-block font-mono text-[11px] font-bold text-[#175CD3] bg-[#EFF6FF] border border-[#175CD3]/30 px-2.5 py-0.5 rounded-md">
                  GATE C · 2027年4月〜 Google Play
                </span>
                <h3 className="text-base font-extrabold text-[#0B1220]">
                  Android Tier 3 大画面品質と開閉時ステート保持
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#344054] leading-[1.75] jp-phrase">
                  <code className="font-mono font-semibold text-[#0B1220]">AndroidManifest.xml</code> に残存する <code className="font-mono">screenOrientation=&quot;portrait&quot;</code> や <code className="font-mono">resizeableActivity=&quot;false&quot;</code> の撤廃に加え、端末開閉（Configuration Change）時に Activity 再生成で予約フォームや決済途中の状態が消えないよう <code className="font-mono">ViewModel</code> / <code className="font-mono">SavedStateHandle</code> 等での状態保全が求められます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Step 1 Static Triage Pipeline & Security Boundary */}
        <section className="py-16 px-4 sm:px-6 bg-[#FAFAFC] border-b border-slate-900/[0.08]">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#059669]">
                02 / AUTOMATED STATIC TRIAGE &amp; SECURITY
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] jp-phrase">
                なぜ「初期コード調査0円・検収後払い」でも高品質・黒字を維持できるのか
              </h2>
              <p className="text-xs sm:text-sm text-[#344054] leading-[1.8] jp-phrase">
                従来の受託開発会社が他社コード引き継ぎ調査に30万〜100万円（1〜2ヶ月）を要していたのは、エンジニアが目視で <code className="font-mono">project.pbxproj</code>・<code className="font-mono">Podfile.lock</code>・<code className="font-mono">build.gradle</code>・Storyboard群を追っていたためです。
              </p>
              <p className="text-xs sm:text-sm text-[#344054] leading-[1.8] jp-phrase">
                当社では独自のローカル静的解析パイプラインにより、お預かりしたリポジトリから15分以内にビルド阻害要因を自動抽出し、<strong>着手前に定額引き受け可否（Green / Yellow / Red）を確定</strong>させます。無理な案件を曖昧なまま着手しないため、引き受けた案件には検収後払いと2027年6月末までの無償再対応保証を付帯できます。
              </p>

              <div className="p-4 rounded-xl bg-white border border-slate-900/[0.09] space-y-2 text-xs text-[#344054]">
                <div className="font-extrabold text-[#0B1220]">
                  機密保持・ソースコードAI取り扱いガバナンス
                </div>
                <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                  <li>事前NDA（または当社押印済・相手方署名不要の機密保持誓約書）差し入れ後にのみコードを受領</li>
                  <li>顧客NDA対象コードの外部AIサービスへの送信・学習投入は社内規約で完全禁止</li>
                  <li>ローカル静的解析CLIおよびオフライン検証環境のみで厳格に処理・診断完了後は速やかに破棄</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#090D16] text-slate-200 border border-slate-800 shadow-device overflow-hidden font-mono text-xs">
              <div className="px-4 py-3 bg-[#111827] border-b border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6EE7B7]">
                  apprescue-triage — STEP 1 Static Audit Output
                </span>
                <span className="text-[10px] text-slate-400">Local Read-Only Scan</span>
              </div>
              <pre className="p-4 sm:p-5 overflow-x-auto leading-[1.7] text-[11px] sm:text-xs text-slate-300">
{`$ python3 -m tools.triage_repo ./client-app-archive
[SCAN] Frameworks: Native iOS (UIKit/Swift) + Android (Kotlin)
[iOS ] IPHONEOS_DEPLOYMENT_TARGET = 12.1  -> [BLOCKED: <13.0 / Spring27 <15.0]
[iOS ] UIRequiresFullScreen = true        -> [FIX: Enable UIScene adaptive]
[iOS ] UIWebView references = 0           -> [PASS: WKWebView clean]
[AND ] targetSdkVersion = 34              -> [UPGRADE: API 35+]
[AND ] screenOrientation="portrait" (7x)  -> [FIX: Tier 3 adaptive unlock]
[UI  ] Detected Screens: 9 (<= 25 cap)    -> [STANDARD SCOPE]
------------------------------------------------------------
VERDICT : GREEN (Fixed-Price Post-Approval Eligible)
ESTIMATE: Dual-OS ¥398,000 (¥0 upfront until store approved)`}
              </pre>
            </div>
          </div>
        </section>

        {/* Section 3: First-Party Production Proof */}
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                03 / FIRST-PARTY PRODUCTION TRACK RECORD
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] jp-phrase">
                自社App Store公開プロダクトで実証済みのネイティブ開発・審査運用体制
              </h2>
              <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                株式会社OpenHealthは営業代行会社ではなく、自社名義（<code className="font-mono">OpenHealth Inc</code>）で医療・ヘルスケア・ライフスタイル領域のネイティブiOSアプリケーションを設計・開発・継続アップデートしています。
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="rounded-2xl p-5 bg-[#FAFAFC] border border-slate-900/[0.08] flex items-start gap-4">
                <Image
                  src="/assets/apps/plates-icon.jpg"
                  alt="Plates: AI Calorie Tracker"
                  width={56}
                  height={56}
                  className="rounded-2xl border border-slate-900/[0.08] shrink-0"
                />
                <div className="space-y-1.5 min-w-0">
                  <div className="font-extrabold text-sm sm:text-base text-[#0B1220]">
                    Plates: AI Calorie Tracker
                  </div>
                  <div className="font-mono text-[11px] text-[#059669] font-semibold">
                    App Store ID: 6756692818 · MinimumOS 15.0+ 適合済
                  </div>
                  <p className="text-xs text-[#344054] leading-relaxed jp-phrase">
                    マルチモーダルAI栄養解析・サブスクリプション課金・多言語ストアスクリーンショット自動生成パイプラインを自社構築・運用。
                  </p>
                  <Link
                    href={`/${locale}/app-rescue/diagnosis?id=6756692818`}
                    className="inline-block font-bold text-xs text-[#175CD3] hover:underline pt-1"
                  >
                    公開メタデータ照合シート（適合済サンプル）を見る →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-[#FAFAFC] border border-slate-900/[0.08] flex items-start gap-4">
                <Image
                  src="/assets/apps/nennebiyori-icon.jpg"
                  alt="ねんねびより"
                  width={56}
                  height={56}
                  className="rounded-2xl border border-slate-900/[0.08] shrink-0"
                />
                <div className="space-y-1.5 min-w-0">
                  <div className="font-extrabold text-sm sm:text-base text-[#0B1220]">
                    ねんねびより（育児睡眠ログ・AI予測）
                  </div>
                  <div className="font-mono text-[11px] text-[#059669] font-semibold">
                    App Store ID: 6808071870 · 自社ネイティブ開発・運用中
                  </div>
                  <p className="text-xs text-[#344054] leading-relaxed jp-phrase">
                    ローカル状態保持・直感的な片手/大画面UI・継続的なiOSアップデート追従とApp Store審査運用を自社エンジニアリング基盤で実践。
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: Deep-Dive Technical Guides Internal Links */}
            <div className="pt-6 border-t border-slate-900/[0.08] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                    04 / DEEP-DIVE TECHNICAL GUIDES
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] mt-1 jp-phrase">
                    {isJa
                      ? 'エラーコード・OS要件別の技術復旧ガイド（全10本）'
                      : 'Deep-Dive Technical Recovery Guides (10 Articles)'}
                  </h2>
                </div>
                <Link
                  href={`/${locale}/app-rescue/guides`}
                  className="text-xs sm:text-sm font-bold text-[#175CD3] hover:underline"
                >
                  {isJa ? 'ガイド一覧ページを開く →' : 'Open Guides Hub →'}
                </Link>
              </div>

              <div className="grid md:grid-cols-2 gap-3.5">
                {guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/${locale}/app-rescue/guides/${g.slug}`}
                    className="group rounded-xl p-4 bg-[#FAFAFC] border border-slate-900/[0.08] hover:border-[#175CD3]/50 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-bold text-[#175CD3] tnum">GUIDE {g.order}</span>
                      <span className="text-[#667085]">{g.targetTags[0]}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#0B1220] group-hover:text-[#175CD3] transition-colors leading-snug jp-phrase">
                      {g[locale].title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#090D16] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-extrabold jp-phrase">
                  貴社アプリまたは顧問先アプリの公開メタデータ照合・一次コード確認（0円・Zoom商談不要）
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 jp-phrase">
                  署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → ストア審査承認後の検収精算まで、メール＆ドキュメント完結で対応いたします。
                </p>
              </div>
              <Link
                href={`/${locale}/app-rescue#diagnosis`}
                className="inline-flex items-center justify-center bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap shrink-0"
              >
                無料一次確認を申し込む →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
