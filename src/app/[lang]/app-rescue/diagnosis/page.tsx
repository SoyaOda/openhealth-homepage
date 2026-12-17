import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { type Locale } from '@/lib/i18n'
import {
  DiagnosisInquiryCard,
  DiagnosisShareToolbar,
} from '@/components/app-rescue/AppRescueInteractive'

interface ItunesAppRecord {
  trackId: number
  trackName: string
  bundleId: string
  sellerName: string
  version: string
  minimumOsVersion: string
  currentVersionReleaseDate: string | null
  screenshotUrls: string[]
  ipadScreenshotUrls: string[]
  artworkUrl512?: string
  artworkUrl100?: string
}

export const metadata: Metadata = {
  title: '2027年4月 ストア提出要件・公開情報検証レポート | OpenHealth AppRescue',
  robots: {
    index: false,
    follow: false,
  },
}

function parseOsVersion(raw: string): number | null {
  const match = raw.match(/^(\d+(?:\.\d+)?)/)
  if (!match) {
    return null
  }
  const parsed = Number.parseFloat(match[1])
  return Number.isFinite(parsed) ? parsed : null
}

async function fetchAppStoreRecord(trackId: string): Promise<ItunesAppRecord | null> {
  if (!/^\d{6,15}$/.test(trackId)) {
    return null
  }
  const res = await fetch(
    `https://itunes.apple.com/lookup?id=${encodeURIComponent(trackId)}&country=jp`,
    { next: { revalidate: 3600 } }
  )
  if (!res.ok) {
    return null
  }
  const payload: unknown = await res.json()
  if (typeof payload !== 'object' || payload === null || !('results' in payload)) {
    return null
  }
  const results = (payload as { results: unknown }).results
  if (!Array.isArray(results) || results.length === 0) {
    return null
  }
  const item = results[0] as Record<string, unknown>
  if (typeof item.trackId !== 'number' || typeof item.trackName !== 'string') {
    return null
  }
  return {
    trackId: item.trackId,
    trackName: item.trackName,
    bundleId: typeof item.bundleId === 'string' ? item.bundleId : 'unknown',
    sellerName: typeof item.sellerName === 'string' ? item.sellerName : '',
    version: typeof item.version === 'string' ? item.version : '1.0',
    minimumOsVersion:
      typeof item.minimumOsVersion === 'string' ? item.minimumOsVersion : '不明',
    currentVersionReleaseDate:
      typeof item.currentVersionReleaseDate === 'string' &&
      item.currentVersionReleaseDate.length >= 10
        ? item.currentVersionReleaseDate
        : null,
    screenshotUrls: Array.isArray(item.screenshotUrls)
      ? item.screenshotUrls.filter((u): u is string => typeof u === 'string')
      : [],
    ipadScreenshotUrls: Array.isArray(item.ipadScreenshotUrls)
      ? item.ipadScreenshotUrls.filter((u): u is string => typeof u === 'string')
      : [],
    artworkUrl512: typeof item.artworkUrl512 === 'string' ? item.artworkUrl512 : undefined,
    artworkUrl100: typeof item.artworkUrl100 === 'string' ? item.artworkUrl100 : undefined,
  }
}

export default async function DynamicDiagnosisPage(props: {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ id?: string }>
}) {
  const { lang } = await props.params
  const query = await props.searchParams
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const dict = await getDictionary(locale)

  const trackId = query.id ?? ''
  const app = trackId ? await fetchAppStoreRecord(trackId) : null

  if (!app) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220]">
        <Header dict={dict} lang={locale} />
        <main className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-900/[0.08] shadow-whisper p-8 text-center space-y-4">
            <div className="font-mono text-xs font-semibold text-[#175CD3] uppercase">
              OPENHEALTH APPRESCUE DIAGNOSTICS
            </div>
            <h1 className="text-xl font-extrabold">
              対象アプリの公開情報が見つかりませんでした
            </h1>
            <p className="text-sm text-[#344054] jp-phrase">
              下記ページよりアプリ名またはストアURLをお送りいただければ、Zoom商談不要・メール＆ドキュメント完結で1営業日以内に公開メタデータおよび公式シミュレータ＋クラウド実機環境による表示検証結果をご共有いたします。
            </p>
            <Link
              href={`/${locale}/app-rescue#diagnosis`}
              className="inline-flex items-center justify-center bg-[#175CD3] text-white font-bold text-sm px-6 py-3 rounded-xl"
            >
              無料一次検証を申し込む →
            </Link>
          </div>
        </main>
        <Footer dict={dict} lang={locale} />
      </div>
    )
  }

  const now = new Date()
  const releaseDate = app.currentVersionReleaseDate
    ? new Date(app.currentVersionReleaseDate)
    : null
  const releaseStr = releaseDate ? releaseDate.toISOString().slice(0, 10) : '公開API未取得'
  const daysStale = releaseDate
    ? Math.max(0, Math.floor((now.getTime() - releaseDate.getTime()) / (1000 * 60 * 60 * 24)))
    : null

  const minOsNum = parseOsVersion(app.minimumOsVersion)
  const isBlockedNowMinOs = minOsNum !== null && minOsNum < 13
  const isBlockedSpring2027MinOs = minOsNum !== null && minOsNum >= 13 && minOsNum < 15
  const isPreIos27Sdk =
    releaseDate !== null ? releaseDate < new Date('2026-09-15T00:00:00Z') : true
  const hasIpad = app.ipadScreenshotUrls.length > 0
  const isLowRisk = !isBlockedNowMinOs && !isBlockedSpring2027MinOs && !isPreIos27Sdk

  const iconUrl =
    app.artworkUrl512 ?? app.artworkUrl100 ?? '/assets/openhealth/openhealth-logo-icon.png'
  const primaryShot = app.screenshotUrls[0] ?? ''

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F8] text-[#0B1220] overflow-x-clip">
      <Header dict={dict} lang={locale} />

      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-slate-900/[0.10] shadow-device overflow-hidden">
          {/* Top Banner: Honest Risk Differentiation */}
          <div className="bg-[#090D16] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span
                className={`inline-block font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                  isLowRisk
                    ? 'text-[#6EE7B7] bg-[#059669]/25 border-[#34D399]/40'
                    : isBlockedNowMinOs
                      ? 'text-[#FCA5A5] bg-[#DC2626]/25 border-[#DC2626]/40'
                      : 'text-amber-200 bg-amber-500/20 border-amber-400/40'
                }`}
              >
                {isLowRisk
                  ? 'App Store 公開メタデータ自動照合：直近ビルド・最低OS要件クリア済'
                  : isBlockedNowMinOs
                    ? 'App Store 公開メタデータ照合：現行提出要件（MinimumOSVersion 13.0+）未達'
                    : '2027年春・4月 Apple / Google ストア提出要件・公開情報照合シート'}
              </span>
              <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight jp-phrase">
                {isLowRisk
                  ? `「${app.trackName}」次回アップデート要件照合レポート（低リスク）`
                  : `「${app.trackName}」次回アップデート提出要件・技術照合シート`}
              </h1>
            </div>
            <div className="bg-white/[0.06] border border-white/15 rounded-xl px-4 py-2.5 text-right shrink-0">
              <div className="font-mono text-[10px] text-slate-300">Apple / Google 新要件適用</div>
              <div className="font-mono text-lg sm:text-xl font-extrabold text-white tnum">
                2027年4月〜
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Scope Clarification Notice */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-[#344054] leading-relaxed jp-phrase">
              <strong>※本シートの位置づけ：</strong>
              App Store 公開API（Track ID: <code className="font-mono">{app.trackId}</code>）の技術メタデータに基づく自動照合結果です。
              現在ストアで公開中のアプリが直ちに削除・利用停止になるものではありませんが、<strong>今後アプリの修正・機能更新・キャンペーン変更等を提出する際</strong>に下記要件への適合が必要となります。
            </div>

            <DiagnosisShareToolbar
              trackId={app.trackId}
              trackName={app.trackName}
              version={app.version}
              minimumOsVersion={app.minimumOsVersion}
              statusSummary={
                isLowRisk
                  ? '直近ビルド・最低OS要件クリア済（低リスク）'
                  : isBlockedNowMinOs
                    ? `対応OS下限 iOS ${app.minimumOsVersion}（現行提出基準 iOS 13.0+ 未達により現在再提出不可）`
                    : isBlockedSpring2027MinOs
                      ? `対応OS下限 iOS ${app.minimumOsVersion}（2027年春 ITMS-90068 iOS 15.0+ 提出制限対象）`
                      : `最終更新 ${releaseStr}（2027年4月 iOS 27+ SDK / iPhone Duo 再ビルド対象）`
              }
            />

            {/* App Metadata Header */}
            <div className="bg-[#FAFAFC] border border-slate-900/[0.08] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <Image
                src={iconUrl}
                alt={app.trackName}
                width={68}
                height={68}
                className="rounded-2xl border border-slate-900/[0.08] bg-white shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="font-mono text-xs text-[#667085] truncate">
                  公開販売元: {app.sellerName}（Bundle ID: {app.bundleId}）
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-[#0B1220] jp-phrase">
                  {app.trackName}{' '}
                  <span className="font-mono text-xs font-semibold text-[#667085] tnum">
                    (v{app.version})
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-0.5 text-xs font-semibold">
                  <span
                    className={`px-2.5 py-0.5 rounded-md font-mono tnum border ${
                      isPreIos27Sdk
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/30'
                    }`}
                  >
                    最終更新: {daysStale !== null ? `${releaseStr}（${daysStale}日経過）` : releaseStr}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md font-mono tnum border ${
                      isBlockedNowMinOs
                        ? 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/30'
                        : isBlockedSpring2027MinOs
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/30'
                    }`}
                  >
                    対応OS下限 (MinimumOSVersion): iOS {app.minimumOsVersion}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono">
                    {hasIpad ? 'iPad画面登録: あり' : 'iPad画面登録: なし（iPhone専用UI）'}
                  </span>
                </div>
              </div>
            </div>

            {/* 2-Column Technical Evaluation */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Left: Objective Metadata Check Table */}
              <div className="lg:col-span-7 rounded-xl border border-slate-900/[0.08] p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#175CD3]" />
                  <span>公開メタデータから確認された技術ステータス</span>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Check 1: MinimumOSVersion */}
                  <div
                    className={`p-3.5 rounded-lg border-l-4 space-y-1 ${
                      isBlockedNowMinOs
                        ? 'bg-[#FEF2F2] border-[#DC2626]'
                        : isBlockedSpring2027MinOs
                          ? 'bg-amber-50 border-amber-500'
                          : 'bg-[#ECFDF5] border-[#059669]'
                    }`}
                  >
                    <div className="font-bold text-[#0B1220]">
                      1. 対応OS下限設定（現在: iOS {app.minimumOsVersion}）
                    </div>
                    <p className="text-[#344054] leading-relaxed jp-phrase">
                      {isBlockedNowMinOs
                        ? `【現在すでに再提出不可】Appleは2026年9月9日より MinimumOSVersion 13.0未満のビルド提出を停止しており、さらに2027年春からは iOS 15.0以上（ITMS-90068）が必須となります。現行設定のままでは軽微な修正版もアップロードできません。`
                        : isBlockedSpring2027MinOs
                          ? `【2027年春より提出不可（ITMS-90068）】2027年春以降、App Store Connectへの提出には MinimumOSVersion 15.0以上が必須となります。次回更新時に Deployment Target の引き上げと非推奨APIの確認が必要です。`
                          : `【適合済】対応OS下限（iOS ${app.minimumOsVersion}）は2027年春の必須下限（iOS 15.0以上）を満たしています。`}
                    </p>
                  </div>

                  {/* Check 2: iOS 27 SDK & April 2027 iPhone Duo */}
                  <div
                    className={`p-3.5 rounded-lg border-l-4 space-y-1 ${
                      isPreIos27Sdk
                        ? 'bg-amber-50 border-amber-500'
                        : 'bg-[#ECFDF5] border-[#059669]'
                    }`}
                  >
                    <div className="font-bold text-[#0B1220]">
                      2. Xcode 27 / iOS 27+ SDK ビルド ＆ iPhone Duo 要件（2027年4月〜）
                    </div>
                    <p className="text-[#344054] leading-relaxed jp-phrase">
                      {isPreIos27Sdk
                        ? `最終リリース（${releaseStr}）が iOS 27 SDK 公開前のため、2027年4月以降にアップデートを提出する際は、iOS 27以降のSDKでの再ビルドが必要です。`
                        : `直近（${releaseStr}）にビルド・公開されています。すでに iOS 27 SDK 以降でビルドされている場合は、Xcode 27 公式シミュレータおよびクラウド実機環境（Remote TestKit等）で669pt低縦幅のレイアウトをご確認ください。`}
                    </p>
                    <p className="text-[#344054] leading-relaxed jp-phrase">
                      {locale === 'ja'
                        ? '2027年4月以降、iPhone Duoのスクリーンショットが必須となるのは、iOS 27.1以降のSDKでビルドしたアプリのみです。'
                        : 'From April 2027, iPhone Duo screenshots are required only for apps built with the iOS 27.1 SDK or later.'}
                    </p>
                  </div>

                  {/* Check 3: Android / Google Play Note */}
                  <div className="p-3.5 rounded-lg bg-slate-50 border-l-4 border-slate-400 space-y-1">
                    <div className="font-bold text-[#0B1220]">
                      3. Android版を併設運用されている場合（Google Play Tier 3）
                    </div>
                    <p className="text-[#344054] leading-relaxed jp-phrase">
                      Google Play でも2027年4月より大画面・折りたたみ品質要件（Tier 3：黒帯解消・開閉時の入力状態保持・マルチウィンドウ）を満たさない通常アプリの更新提出が制限されます（未更新のまま公開維持する場合は影響ありません）。
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Visual Explanation of iPhone Duo Rebuild Behavior */}
              <div className="lg:col-span-5 rounded-xl border border-slate-900/[0.08] p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-800" />
                  <span>iOS 27+ SDK 再ビルド時の画面挙動イメージ</span>
                </div>

                <div className="rounded-xl bg-[#090D16] text-white p-4 flex flex-col items-center gap-3">
                  <div className="w-[216px] h-[148px] rounded-xl bg-black border-2 border-slate-600 relative flex items-center justify-center overflow-hidden shrink-0">
                    <div className="absolute inset-y-0 left-1/2 w-0.5 bg-[#EF4444]/70 z-10" />
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded">
                      旧SDK黒帯
                    </span>
                    {primaryShot ? (
                      <Image
                        src={primaryShot}
                        alt="Current Store Screenshot"
                        width={68}
                        height={138}
                        className="h-[134px] w-[64px] object-cover border border-white/25"
                      />
                    ) : (
                      <div className="h-[134px] w-[64px] bg-slate-800 border border-white/20" />
                    )}
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-[#FCA5A5] bg-[#DC2626]/25 px-1.5 py-0.5 rounded">
                      669pt制限
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed jp-phrase">
                    {hasIpad
                      ? 'iPad用レイアウト登録がありますが、iPhone Duo展開時は縦幅が669ptと低く中央に折り目領域があるため、新SDKビルド時に下部ボタン見切れがないかの公式シミュレータ＋クラウド実機検証を推奨します。'
                      : '現在iPhone縦長画面のみで登録されているため、iOS 27+ SDKで再ビルドして黒帯保護が解除されると、展開時（縦幅669pt）に下部ボタン見切れや中央折り目干渉が起きやすい構成です。'}
                  </p>
                </div>
              </div>
            </div>

            {/* Respectful, Non-Pushy Next Step CTA */}
            <div className="rounded-xl bg-[#FAFAFC] border border-slate-900/[0.10] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0B1220] jp-phrase">
                  {isLowRisk
                    ? '次回更新時の14項目ストア適合・検収確認や、定額アプリ保守（月額29,800円〜）のご相談はこちら'
                    : '【コード未回収でもURLのみで0円開始】前任引継テンプレ送付〜検収後払い改修のご案内'}
                </h2>
                <p className="text-xs sm:text-sm text-[#344054] leading-relaxed jp-phrase">
                  当時の開発会社との保守契約が終了しソースコード・署名鍵の所在が不明な段階でも、株式会社OpenHealthにて<strong>①ストアURLのみでの公開リスク診断書＋前任開発元への引き継ぎ確認テンプレ（0円）→ ②署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → ③Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収 → ④着手金0円・ストア審査承認後の検収後払い（保守12ヶ月セット時 iOS初期9.8万円〜／単発19.8万円〜）</strong>までメール完結（ご希望時のみ15分通話も可）でお引き受けしております。
                </p>
              </div>
              <div className="shrink-0 flex flex-col sm:flex-row gap-2.5">
                <Link
                  href={`/${locale}/app-rescue/sample-report`}
                  className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1220] font-bold text-xs sm:text-sm whitespace-nowrap"
                >
                  無料診断書の実物見本を見る
                </Link>
                <Link
                  href={`/${locale}/app-rescue?app=${encodeURIComponent(app.trackName)}#pricing`}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>対応範囲・料金比較を見る</span>
                  <span aria-hidden="true" className="font-mono">→</span>
                </Link>
              </div>
            </div>

            {/* Inline Pre-Filled 1-Click Diagnosis / Handover Checklist Request */}
            <DiagnosisInquiryCard
              isJa={locale === 'ja'}
              variant="a"
              initialCompany={app.sellerName.slice(0, 200)}
              initialApp={`${app.trackName} (Track ID: ${app.trackId})`.slice(0, 300)}
            />

            <div className="pt-2 border-t border-slate-900/[0.06] flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-[#667085] font-mono">
              <span>作成：株式会社 OpenHealth（https://www.openhealth.co.jp） / info@openhealth.co.jp</span>
              <span className="tnum">APP STORE METADATA CHECK · ID {app.trackId}</span>
            </div>
          </div>
        </div>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
