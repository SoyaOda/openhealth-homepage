import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { type Locale } from '@/lib/i18n'
import { getAllAppRescueGuides } from '@/lib/appRescueGuides'
import {
  DiagnosisInquiryCard,
  FoldableSimulator,
  LiveAppStoreChecker,
} from '@/components/app-rescue/AppRescueInteractive'

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await props.params
  const isJa = lang !== 'en'
  return {
    title: isJa
      ? 'AppRescue 2027｜2027年4月 iPhone Duo・Google Play更新停止対策＆アプリ保守引き継ぎ'
      : 'AppRescue 2027 | April 2027 iPhone Duo & Google Play Compliance & App Maintenance',
    description: isJa
      ? '他社開発・仕様書なし・前任者不在の放置iOS/Androidアプリを救済。コード所在不明でもURLだけで無料診断・着手金0円・ストア審査承認後の検収後払い（年間保守セット時 初期98,000円〜／単発198,000円〜）。株式会社OpenHealth運営。'
      : 'Zero-upfront mobile app rescue and maintenance takeover for the April 2027 Apple iPhone Duo & Google Play Tier 3 enforcement deadline. Operated by OpenHealth Inc.',
    alternates: {
      canonical: `/${lang}/app-rescue`,
      languages: {
        ja: '/ja/app-rescue',
        en: '/en/app-rescue',
      },
    },
  }
}

export default async function AppRescuePage(props: {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ v?: string; sim?: string; app?: string }>
}) {
  const { lang } = await props.params
  const query = await props.searchParams
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const dict = await getDictionary(locale)
  const isJa = locale === 'ja'
  const variant: 'a' | 'b' = query.v === 'b' ? 'b' : 'a'
  const initialSimMode: 'legacy' | 'broken' | 'rescued' =
    query.sim === 'legacy' || query.sim === 'rescued' ? query.sim : 'broken'
  const initialApp = typeof query.app === 'string' ? query.app.slice(0, 160) : ''
  const guides = getAllAppRescueGuides()

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'AppRescue 2027（他社開発iOS/Androidアプリの2027年4月ストア要件改修・定額保守引き継ぎ）',
        provider: {
          '@type': 'Organization',
          name: '株式会社OpenHealth',
          url: 'https://www.openhealth.co.jp',
        },
        areaServed: 'JP',
        description:
          '仕様書なし・前任者不在のiOS/Androidアプリを対象に、ITMS-90068 (MinimumOSVersion 15.0)・iOS 27 SDK (iPhone Duo 669pt)・Google Play Tier 3大画面要件への適合改修を一次コード調査0円・検収後払いで代行。',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '設計書や仕様書が残っておらず当時の開発会社と連絡が取れなくても対応可能ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'はい。現行ソースコード（GitまたはZIP）とストアアカウント管理権限があれば、ローカル静的解析CLIにより依存関係と画面構成を解析し、無料で一次引き受け判定と確定見積もりを提示します。',
            },
          },
          {
            '@type': 'Question',
            name: 'ITMS-90068（MinimumOSVersion 15.0）や2027年4月のiPhone Duo・Google Play Tier 3要件とは何ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'App Store Connectでは2026年9月よりiOS 13未満、2027年春よりiOS 15未満のビルド提出が制限され、2027年4月からはiOS 27+ SDKとiPhone Duoスクリーンショット提出、およびGoogle Play Tier 3大画面品質未達アプリの更新制限が適用される見込みです（2026年12月時点の公開情報）。',
            },
          },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Urgent Compliance Strip */}
      <div className="bg-[#090D16] text-white border-b border-white/10 px-4 py-2.5 text-center text-xs sm:text-sm font-medium">
        <span className="inline-block font-mono text-[11px] font-bold text-[#FCA5A5] bg-[#DC2626]/25 border border-[#DC2626]/40 px-2 py-0.5 rounded mr-2 tnum">
          2027.04 ENFORCEMENT · 残り約3.5ヶ月
        </span>
        <span>
          {isJa
            ? 'Apple（iOS 27 SDK / MinimumOS 15 / iPhone Duo）＆ Google Play（Tier 3 更新制限）適用に向けた引き継ぎ相談を受付中'
            : 'Now accepting enterprise app handovers ahead of the April 2027 Apple & Google Play submission requirements'}
        </span>
      </div>

      <Header dict={dict} lang={locale} />

      <main className="flex-1">
        {/* 1. Hero + Interactive Inquiry Form */}
        <section className="bg-architectural-grid border-b border-slate-900/[0.08] py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-900/[0.08] shadow-whisper">
                <span className="h-2 w-2 rounded-full bg-[#059669]" />
                <span className="font-mono text-xs font-semibold text-slate-700">
                  {variant === 'b'
                    ? isJa
                      ? '他社開発・仕様書なしアプリの定額保守リプレイス'
                      : 'PREDICTABLE FIXED-RATE LEGACY APP RETAINERS'
                    : isJa
                      ? '他社開発・前任者不在・仕様書なしの放置アプリ救済専門'
                      : 'LEGACY & UNDOCUMENTED MOBILE APP RESCUE'}
                </span>
              </div>

              <h1 className="text-[25px] sm:text-5xl font-extrabold tracking-[-0.025em] leading-[1.28] sm:leading-[1.22] text-[#0B1220] jp-phrase">
                {variant === 'b' ? (
                  isJa ? (
                    <>
                      他社開発アプリの保守を
                      <br />
                      <span className="text-[#175CD3]">月額29,800円〜へ定額移行</span>し、
                      <br />
                      2027年4月対応も一括完了。
                    </>
                  ) : (
                    <>
                      Move legacy app maintenance to{' '}
                      <span className="text-[#175CD3]">¥29,800/mo</span> and pass April 2027 gates.
                    </>
                  )
                ) : isJa ? (
                  <>
                    2027年4月のアプリ更新停止リスクを、
                    <br />
                    <span className="text-[#175CD3]">ストア審査承認まで着手金0円</span>で
                    <br />
                    一括解除します。
                  </>
                ) : (
                  <>
                    Unlock the April 2027 store update block with{' '}
                    <span className="text-[#175CD3]">¥0 upfront until approved</span>.
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#344054] leading-[1.75] jp-phrase">
                {isJa
                  ? '「数年前に外注で作ったアプリ、当時の開発会社と連絡が取れない」「引き継ぎ調査だけで他社に50万〜100万円と言われた」法人様へ。株式会社OpenHealthのAIコード構造解析パイプラインにより、事前コード調査0円・最短5営業日でiPhone Duo / Google Play Tier 3要件へ適合させます。'
                  : 'Built for businesses whose external agency disappeared or quoted ¥1M+ just to inspect legacy code. OpenHealth’s automated static & simulator pipeline modernizes your iOS and Android apps in as little as 5 business days—with ¥0 upfront and post-approval settlement.'}
              </p>

              {/* 3 Key Pillars */}
              <div className="grid sm:grid-cols-3 gap-3.5 pt-1">
                <div className="bg-white rounded-xl p-4 border border-slate-900/[0.08] shadow-whisper">
                  <div className="font-mono text-2xl font-extrabold text-[#059669] tnum">¥0</div>
                  <div className="text-xs font-bold text-[#0B1220] mt-1">
                    {isJa ? '他社コード・権限の事前調査' : 'Source & Account Triage'}
                  </div>
                  <div className="text-[11px] text-[#667085] mt-0.5 tnum">
                    {isJa ? '（一般的な受託見積目安・当社調べ）' : '(Typical agency quote range)'}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-slate-900/[0.08] shadow-whisper">
                  <div className="font-mono text-2xl font-extrabold text-[#175CD3] tnum">後払い</div>
                  <div className="text-xs font-bold text-[#0B1220] mt-1">
                    {isJa ? 'ストア審査承認後の検収精算' : 'Post-Approval Billing'}
                  </div>
                  <div className="text-[11px] text-[#667085] mt-0.5">
                    {isJa ? '対象要件の合格確認まで請求0円' : 'Pay after store approval'}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-slate-900/[0.08] shadow-whisper">
                  <div className="font-mono text-2xl font-extrabold text-[#0B1220] tnum">
                    ¥29,800<span className="text-xs font-semibold">/月〜</span>
                  </div>
                  <div className="text-xs font-bold text-[#0B1220] mt-1">
                    {isJa ? '移行後のAI定額アプリ保守' : 'Ongoing OS Retainer'}
                  </div>
                  <div className="text-[11px] text-[#667085] mt-0.5">
                    {isJa ? '年次OS適合＋月1回（2h）軽微修正' : 'Includes annual OS SDK updates'}
                  </div>
                </div>
              </div>

              {/* A/B Angle Toggle Helper & Tech Stack Chips */}
              <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#667085]">
                <span className="font-semibold text-[#0B1220]">対応スタック:</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-900/[0.08]">Swift / UIKit / SwiftUI</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-900/[0.08]">Kotlin / Android</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-900/[0.08]">Flutter 3.x</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-900/[0.08]">React Native / Expo</span>
              </div>
            </div>

            {/* Right 5 Cols: Conversion Form */}
            <div className="lg:col-span-5 min-w-0">
              <DiagnosisInquiryCard isJa={isJa} variant={variant} initialApp={initialApp} />
            </div>
          </div>

          {/* Instant Self-Serve App Store Metadata Checker */}
          <div className="max-w-7xl mx-auto mt-10">
            <LiveAppStoreChecker isJa={isJa} />
          </div>
        </section>

        {/* 2. Interactive Visual Proof: Why April 2027 Breaks Legacy Apps */}
        <section className="py-20 px-4 sm:px-6 bg-white border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#DC2626]">
                APRIL 2027 ENFORCEMENT · TECHNICAL REALITY
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B1220] jp-phrase">
                {isJa
                  ? 'なぜ「2027年4月」を過ぎると既存アプリが更新不能になるのか？'
                  : 'Why Legacy Apps Face an Update Freeze in April 2027'}
              </h2>
              <p className="text-sm sm:text-base text-[#344054] leading-relaxed jp-phrase">
                {isJa
                  ? 'Apple と Google が奇しくも同じ「2027年4月」から新SDK・大画面品質要件を適用します。公開中のアプリが直ちにストアから消えるわけではありませんが、4月以降は不具合修正・キャンペーン更新・OS不具合対応を含む次回のアップデート提出時に新要件への適合が必須となります。'
                  : 'Both Apple and Google enforce new SDK and foldable/large-screen standards starting April 2027 for all subsequent app updates.'}
              </p>

              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.09]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-extrabold text-sm sm:text-[15px] text-[#0B1220]">
                      1. Apple App Store（iOS 27+ SDK・Duo画面必須）
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#B91C1C] bg-[#FEE2E2] px-2.5 py-0.5 rounded-md whitespace-nowrap shrink-0 tnum">
                      2027.04〜
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-[#344054] mt-2 leading-[1.7] jp-phrase">
                    iPhone Duo専用解像度（外側 <code className="font-mono font-semibold text-[#0B1220] tnum">1398×2034</code> / 内側 <code className="font-mono font-semibold text-[#0B1220] tnum">2007×2853</code>）の提出が必須化。さらに新SDKで再ビルドすると従来の黒帯保護が解除され、縦幅 <code className="font-mono font-semibold text-[#0B1220] tnum">669pt</code> 制限でのボタン見切れや中央折り目被りが顕在化します。
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#FEF2F2]/75 border border-[#DC2626]/25">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-extrabold text-sm sm:text-[15px] text-[#991B1B]">
                      2. Google Play（Tier 3 未達で更新完全ブロック）
                    </span>
                    <span className="font-mono text-[11px] font-bold text-white bg-[#DC2626] px-2.5 py-0.5 rounded-md whitespace-nowrap shrink-0">
                      更新完全停止
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-[#7F1D1D] mt-2 leading-[1.7] jp-phrase">
                    Google側はさらに厳格です。Tier 3（黒帯の完全撤廃・画面開閉時のフォーム入力やスクロール状態保持・マルチウィンドウ）と専用スクショを満たさない通常アプリは、Play Console上でのアップデート提出が制限される見込みです（2026年12月時点の公開情報）。
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <FoldableSimulator isJa={isJa} initialMode={initialSimMode} />
            </div>
          </div>
        </section>

        {/* 3. Transparent Pricing & Competitor Comparison */}
        <section className="py-20 px-4 sm:px-6 bg-[#FAFAFC] border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12 space-y-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                PRICING &amp; ARCHITECTURE COMPARISON
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1220] jp-phrase">
                {isJa
                  ? '従来の受託開発会社とのコスト・保証比較'
                  : 'How AppRescue Compares to Traditional Agencies'}
              </h2>
              <p className="text-sm sm:text-base text-[#344054] leading-relaxed jp-phrase">
                {isJa
                  ? '人間が手作業で数週間かけていた「仕様書なしコードの依存関係解析」と「全姿勢UI崩れ検証」をAIエージェント基盤で自動化しているため、品質を落とさず初期調査0円・圧倒的低価格を実現しています。'
                  : 'Automated static dependency analysis and multi-posture simulator testing eliminate weeks of manual reverse-engineering.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-900/[0.09] shadow-whisper overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr className="bg-[#090D16] text-white text-xs sm:text-sm">
                    <th className="py-4 px-5 font-semibold w-[22%]">比較項目</th>
                    <th className="py-4 px-5 font-semibold text-slate-300 w-[23%]">一般的な受託開発会社（当社調べ目安）</th>
                    <th className="py-4 px-5 font-semibold text-slate-300 w-[23%]">個人フリーランス外注（目安）</th>
                    <th className="py-4 px-5 font-bold text-[#6EE7B7] bg-[#111827] w-[32%]">
                      株式会社OpenHealth（AppRescue）
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/[0.08] text-xs sm:text-sm">
                  <tr>
                    <td className="py-4 px-5 font-bold text-[#0B1220]">他社コード引き継ぎ調査</td>
                    <td className="py-4 px-5 text-[#344054] tnum">30万〜100万円（1〜2ヶ月）</td>
                    <td className="py-4 px-5 text-[#344054] tnum">5万〜15万円（頓挫リスクあり）</td>
                    <td className="py-4 px-5 font-extrabold text-[#059669] bg-[#059669]/[0.05] tnum">
                      完全無料（0円・最短3営業日判定）
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-bold text-[#0B1220]">
                      2027年4月改修・審査代行
                    </td>
                    <td className="py-4 px-5 text-[#344054] tnum">60万〜150万円（着手金前払い）</td>
                    <td className="py-4 px-5 text-[#344054] tnum">10万〜30万円（審査通過保証なし）</td>
                    <td className="py-4 px-5 font-extrabold text-[#0B1220] bg-[#059669]/[0.05] tnum">
                      <span className="inline-block text-[11px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded mb-1">
                        年間保守12ヶ月セット割（iOS初期50%OFF／両OS 15万円圧縮）
                      </span>
                      <span className="block">
                        iOS初期 98,000円〜 / 両OS初期 248,000円〜
                      </span>
                      <span className="block text-xs font-bold text-[#344054] mt-0.5">
                        （単発改修のみ：iOS 198,000円〜 / 両OS 398,000円〜）
                      </span>
                      <span className="block text-xs text-[#059669] mt-1">
                        ※着手金0円・ストア審査承認＆14項目検収完了後の検収後払い（6月末まで無償再対応保証）
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-bold text-[#0B1220]">移行後の月額アプリ保守</td>
                    <td className="py-4 px-5 text-[#344054] tnum">月額 80,000〜200,000円</td>
                    <td className="py-4 px-5 text-[#344054]">継続保守なし（連絡途絶リスク）</td>
                    <td className="py-4 px-5 font-extrabold text-[#175CD3] bg-[#059669]/[0.05] tnum">
                      月額 29,800円〜／1アプリ（年次OS適合＋月1回［2h以内］軽微修正込）
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-bold text-[#0B1220]">開発体制・技術証明</td>
                    <td className="py-4 px-5 text-[#344054]">アカウント営業窓口（多階層プロジェクト体制）</td>
                    <td className="py-4 px-5 text-[#344054]">個人依存・法人与信なし</td>
                    <td className="py-4 px-5 font-bold text-[#0B1220] bg-[#059669]/[0.05]">
                      株式会社OpenHealth 直轄開発
                      <span className="block text-xs font-semibold text-[#344054] mt-0.5">
                        （自社iOSアプリをApp Storeで現役開発・運用）
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. Risk-Zero 3-Step Flow & Engineering Proof */}
        <section className="py-20 px-4 sm:px-6 bg-white border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto space-y-16">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3] mb-3">
                ZERO-RISK &amp; ZERO-ZOOM ASYNC WORKFLOW
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B1220] mb-3 jp-phrase">
                {isJa
                  ? 'Zoom商談不要・メール＆ドキュメント完結。着手金0円・検収後払いで進める安心の3ステップ'
                  : 'Zero-Zoom Async Completion: Three Steps with Post-Approval Settlement'}
              </h2>
              <p className="text-xs sm:text-sm text-[#344054] mb-8 leading-relaxed jp-phrase">
                {isJa
                  ? '多忙な情報システム部門・開発リーダー・事業責任者様向けに、営業電話やオンライン会議を一切挟まず「署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → ストア審査承認後の検収精算」までテキストのみで完結いただけます。'
                  : 'Designed for busy engineering leads and enterprise owners: complete NDA pledge, ¥0 static repository triage, simulator + cloud-device verification, and post-approval settlement 100% asynchronously.'}
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-2xl p-6 border border-slate-900/[0.09] bg-[#FAFAFC] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-500">STEP 01</span>
                    <span className="font-mono text-sm font-extrabold text-[#059669] tnum">¥0（Zoom不要）</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B1220]">
                    URL無料点検・前任引継支援 ＆ 0円一次コード静的診断
                  </h3>
                  <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                    ソースコードや署名鍵の保管場所が不明な段階でも、ストアURL 1本だけで公開リスク点検シートと「前任開発元への引き継ぎ確認テンプレ」を無償送付。コード確認時も当社押印済・貴社署名不要の「差し入れ型機密保持誓約書PDF」を添えてローカル静的解析し、確定見積を書面提示します（ここまで0円）。
                  </p>
                  <Link
                    href={`/${locale}/app-rescue/sample-report`}
                    className="inline-block text-xs font-bold text-[#175CD3] hover:underline pt-1"
                  >
                    無料で届く診断書＆14項目ストア適合・検収確認表の実物見本 →
                  </Link>
                </div>

                <div className="rounded-2xl p-6 border-2 border-[#175CD3] bg-white shadow-whisper space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#175CD3]">STEP 02</span>
                    <span className="font-mono text-sm font-extrabold text-[#175CD3]">審査合格まで ¥0</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B1220]">
                    UI崩れ改修・14項目検収・両ストア審査代行
                  </h3>
                  <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                    iPhone Duo / Android Tier 3 のレイアウト適合、Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収、必須解像度スクショ生成、審査提出まで一括代行。<strong>ストア審査承認後の検収精算</strong>となります。
                  </p>
                </div>

                <div className="rounded-2xl p-6 border border-slate-900/[0.09] bg-[#FAFAFC] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-500">STEP 03</span>
                    <span className="font-mono text-sm font-extrabold text-[#0B1220] tnum">月 ¥29,800〜</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B1220]">
                    AI定額アプリ保守への移行（任意）
                  </h3>
                  <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                    単発改修のみのご依頼も可能です。継続保守をご希望の場合、毎年秋・春の必須iOS/Android SDK追従、クラッシュ監視、月1回（2h以内）までの軽微な文言・バナー修正を月額29,800円〜でカバーします。
                  </p>
                </div>
              </div>
            </div>

            {/* Operated by OpenHealth Inc. Authority Box */}
            <div className="rounded-2xl bg-[#FAFAFC] border border-slate-900/[0.09] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#175CD3]">
                  OPERATED BY OPENHEALTH INC.
                </div>
                <h3 className="text-xl font-extrabold text-[#0B1220] jp-phrase">
                  現役でApp Storeプロダクトを開発・運用する株式会社OpenHealthが直轄対応
                </h3>
                <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                  代表の小田 惣也（医師・大阪大学医学博士［AI診断学］・ハーバード大学公衆衛生大学院修士）のもと、自社でもマルチモーダルAI栄養管理アプリ『Plates』や育児支援アプリ『ねんねびより』を企画・ネイティブ開発・ストア運用しています。営業ブローカーではなく、一次開発チームが直接コードを引き継ぎます。
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <Link
                    href={`/${locale}/app-rescue/sample-report`}
                    className="text-xs sm:text-sm font-bold text-[#059669] hover:underline"
                  >
                    無料診断書＆14項目ストア適合・検収確認表の見本を見る →
                  </Link>
                  <Link
                    href={`/${locale}/app-rescue/guides`}
                    className="text-xs sm:text-sm font-bold text-[#175CD3] hover:underline"
                  >
                    エラー・要件別の技術復旧ガイド（全10本） →
                  </Link>
                  <Link
                    href={`/${locale}/app-rescue/case-study`}
                    className="text-xs sm:text-sm font-bold text-[#175CD3] hover:underline"
                  >
                    技術移行リファレンスを見る →
                  </Link>
                  <Link
                    href={`/${locale}`}
                    className="text-xs sm:text-sm font-bold text-[#344054] hover:underline"
                  >
                    コーポレートトップ・会社概要 →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-slate-900/[0.08] flex items-center gap-3">
                  <Image
                    src="/assets/apps/plates-icon.jpg"
                    alt="Plates"
                    width={44}
                    height={44}
                    className="rounded-xl border border-slate-900/[0.08] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#0B1220] truncate">Plates AI</div>
                    <div className="font-mono text-[10px] text-[#059669] font-semibold">iOS 27 / Duo 669pt 検証済</div>
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-900/[0.08] flex items-center gap-3">
                  <Image
                    src="/assets/apps/nennebiyori-icon.jpg"
                    alt="ねんねびより"
                    width={44}
                    height={44}
                    className="rounded-xl border border-slate-900/[0.08] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#0B1220] truncate">ねんねびより</div>
                    <div className="font-mono text-[10px] text-[#059669] font-semibold">自社App Store現役運用</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4.5 Programmatic Technical Guides Hub Section (Internal SEO Link Equity) */}
        <section className="py-20 px-4 sm:px-6 bg-[#FAFAFC] border-b border-slate-900/[0.08]">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                  ENGINEERING KNOWLEDGE BASE · TECHNICAL GUIDES
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B1220] jp-phrase">
                  {isJa
                    ? 'エラーコード・OS要件別の技術復旧ガイド（社内調査・稟議用）'
                    : 'Deep-Dive Engineering Guides by Store Error & Gate'}
                </h2>
                <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                  {isJa
                    ? 'ITMS-90068 / ITMS-90809 のバイナリ特定手順から、iPhone Duo 669pt論理高対応、Google Play Tier 3 更新制限の範囲、前任不在アプリの権限引き継ぎまで、実務仕様を公開しています。'
                    : 'Detailed compiler, manifest, and store handover references prepared by OpenHealth’s mobile engineering team.'}
                </p>
              </div>
              <Link
                href={`/${locale}/app-rescue/guides`}
                className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#175CD3] hover:underline shrink-0"
              >
                <span>{isJa ? '技術復旧ガイド一覧（全10本）を見る' : 'View All 10 Engineering Guides'}</span>
                <span aria-hidden="true" className="font-mono">→</span>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {guides.map((g) => {
                const gc = g[locale]
                return (
                  <Link
                    key={g.slug}
                    href={`/${locale}/app-rescue/guides/${g.slug}`}
                    className="group bg-white rounded-2xl p-5 border border-slate-900/[0.08] shadow-whisper hover:border-[#175CD3]/50 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-bold text-[#175CD3] bg-[#EFF6FF] border border-[#175CD3]/20 px-2 py-0.5 rounded tnum">
                          GUIDE {g.order}
                        </span>
                        <span className="text-[#667085] tnum">
                          {isJa ? `読了 ${g.readingMinutes}分` : `${g.readingMinutes} min`}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0B1220] group-hover:text-[#175CD3] transition-colors leading-snug jp-phrase">
                        {gc.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-900/[0.06]">
                      {g.targetTags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] text-[#475467] bg-[#FAFAFC] border border-slate-900/[0.08] px-2 py-0.5 rounded tnum"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* 5. Enterprise FAQ */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#175CD3]">
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">
                よくあるご質問
              </h2>
            </div>

            <div className="space-y-3.5">
              <div className="bg-[#FAFAFC] rounded-xl p-6 border border-slate-900/[0.08]">
                <h3 className="font-extrabold text-sm sm:text-base text-[#0B1220]">
                  Q. 設計書や仕様書が一切残っておらず、当時の担当者も退職していますが対応可能ですか？
                </h3>
                <p className="text-xs sm:text-sm text-[#344054] mt-2 leading-relaxed jp-phrase">
                  A. はい、問題ございません。引き継ぎ案件の大半は仕様書が存在しない状態です。ソースコード（GitHub / GitLab / Bitbucket または ZIPファイル）とストアアカウント権限さえあれば、AIコード解析により画面遷移・依存ライブラリを自動復元して診断いたします。万一ソースコード自体が紛失している場合も、STEP 1（無料）で判別し最適な再構築プランをご提案可能です。
                </p>
              </div>

              <div className="bg-[#FAFAFC] rounded-xl p-6 border border-slate-900/[0.08]">
                <h3 className="font-extrabold text-sm sm:text-base text-[#0B1220] jp-phrase">
                  Q. 事前のZoom商談や電話ヒアリングなし（メール・ドキュメントのみ）で診断から検収まで完結できますか？
                </h3>
                <p className="text-xs sm:text-sm text-[#344054] mt-2 leading-relaxed jp-phrase">
                  A. はい、完全に非同期テキストのみで完結いただけます。多忙な情報システム担当者様・事業責任者様向けに「ストアURLでの公開リスク点検 → 署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → 着手金0円・ストア審査承認後の検収精算（電子注文書PDF＋請求書銀行振込）」までメール＆書面のみで進行可能です（ご希望の場合のみ15分オンライン通話も承ります）。
                </p>
              </div>

              <div className="bg-[#FAFAFC] rounded-xl p-6 border border-slate-900/[0.08]">
                <h3 className="font-extrabold text-sm sm:text-base text-[#0B1220]">
                  Q. 「審査通過まで費用0円（検収後払い）」の適用条件と4月以降の保証を教えてください。
                </h3>
                <p className="text-xs sm:text-sm text-[#344054] mt-2 leading-relaxed jp-phrase">
                  A. STEP 1（無料一次確認）にて「①公開版と一致するソースコード・署名鍵が存在し、元開発会社との契約上、貴社に改変権限があることをご確認いただけること」「②貴社名義のストア管理権限が利用可能で現行ビルドが再現できること」を確認し、確定見積もりをご提示・ご契約いただいた案件が対象です。着手金は0円で、各OSのストア審査承認および「14項目ストア適合・検収確認表（Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境［Remote TestKit等］による検証）」の充足をご確認いただいた後に初めてご請求いたします。さらに1〜3月中に先行アップデートした場合も、<strong>2027年6月30日までの初回提出で対象要件（新SDK・大画面UI・必須スクショ）に関する指摘があった場合は無償で再対応</strong>いたします。
                </p>
              </div>

              <div className="bg-[#FAFAFC] rounded-xl p-6 border border-slate-900/[0.08]">
                <h3 className="font-extrabold text-sm sm:text-base text-[#0B1220]">
                  Q. お預かりしたソースコードのセキュリティやAIへの入力はどう管理されていますか？
                </h3>
                <p className="text-xs sm:text-sm text-[#344054] mt-2 leading-relaxed jp-phrase">
                  A. ソースコードご共有前に必ずNDA（または当社押印済・貴社署名不要の差し入れ型機密保持誓約書PDF）を締結いたします。お預かりしたコードや機密情報を外部AIサービス（モデル学習利用されるコンシューマAI等）へ送信することは社内規約で完全禁止しており、ローカル静的解析環境のみで厳格に取り扱います。料金プランも「AI定額保守12ヶ月セット割（iOS初期98,000円＋月額29,800円＝初年度総額455,600円〜・税別）」と「単発改修のみ（保守なし：iOS単体198,000円〜・税別）」からお選びいただけます。
                </p>
              </div>

              <div className="bg-[#FAFAFC] rounded-xl p-6 border border-slate-900/[0.08]">
                <h3 className="font-extrabold text-sm sm:text-base text-[#0B1220]">
                  Q. Web制作会社・代理店ですが、顧問先アプリの提案用診断書作成や黒子（OEM）をお願いできますか？
                </h3>
                <p className="text-xs sm:text-sm text-[#344054] mt-2 leading-relaxed jp-phrase">
                  A. はい、ネイティブアプリ部門を持たないWeb制作会社様・広告代理店様向けの黒子OEMパートナー枠をご用意しております。顧問先様のアプリURL（複数まとめて可）をお送りいただければ、<strong>OpenHealth名義を出さない「貴社名義のクライアント提案用1枚リスク診断PDF」を翌営業日までに無償作成</strong>いたします。受注時も着手金0円・ストア審査承認後の検収後払い（直販比20%OFF卸：保守セット初期78,400円〜／単発158,400円〜、または丸投げ紹介20%還元・Web領域への顧客不可侵保証）にてご利用いただけます。
                </p>
              </div>
            </div>

            <div className="pt-4 text-center">
              <a
                href="#diagnosis"
                className="inline-flex items-center justify-center gap-2 bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-xl transition-colors"
              >
                <span>無料1枚リスク診断を申し込む（上部フォームへ）</span>
                <span aria-hidden="true" className="font-mono">↑</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
