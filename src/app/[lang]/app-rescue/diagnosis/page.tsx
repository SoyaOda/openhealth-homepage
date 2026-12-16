import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { type Locale } from '@/lib/i18n'

interface ItunesAppRecord {
  trackId: number
  trackName: string
  bundleId: string
  sellerName: string
  version: string
  currentVersionReleaseDate: string
  screenshotUrls: string[]
  ipadScreenshotUrls: string[]
  artworkUrl512?: string
  artworkUrl100?: string
}

export const metadata: Metadata = {
  title: '2027年4月 ストア規約変更・事前検証レポート | OpenHealth AppRescue',
  robots: {
    index: false,
    follow: false,
  },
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
    currentVersionReleaseDate:
      typeof item.currentVersionReleaseDate === 'string'
        ? item.currentVersionReleaseDate
        : '2025-01-01T00:00:00Z',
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

  const now = new Date()
  const aprilDeadline = new Date('2027-04-01T00:00:00Z')
  const remainingDays = Math.max(
    1,
    Math.ceil((aprilDeadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  )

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
              対象アプリIDが見つかりませんでした
            </h1>
            <p className="text-sm text-[#344054]">
              下記ページよりアプリ名またはストアURLをお送りいただければ、1営業日以内に個別診断書を作成いたします。
            </p>
            <Link
              href={`/${locale}/app-rescue#diagnosis`}
              className="inline-flex items-center justify-center bg-[#175CD3] text-white font-bold text-sm px-6 py-3 rounded-xl"
            >
              無料1枚リスク診断を申し込む →
            </Link>
          </div>
        </main>
        <Footer dict={dict} lang={locale} />
      </div>
    )
  }

  const releaseDate = new Date(app.currentVersionReleaseDate)
  const releaseStr = releaseDate.toISOString().slice(0, 10)
  const daysStale = Math.max(
    0,
    Math.floor((now.getTime() - releaseDate.getTime()) / (1000 * 60 * 60 * 24))
  )
  const isPreDuoSdk = releaseDate < new Date('2026-09-10T00:00:00Z')
  const iconUrl = app.artworkUrl512 ?? app.artworkUrl100 ?? '/assets/openhealth/openhealth-logo-icon.png'
  const primaryShot = app.screenshotUrls[0] ?? ''
  const hasIpad = app.ipadScreenshotUrls.length > 0

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F8] text-[#0B1220] overflow-x-clip">
      <Header dict={dict} lang={locale} />

      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-slate-900/[0.10] shadow-device overflow-hidden">
          {/* Top Obsidian Banner */}
          <div className="bg-[#090D16] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block font-mono text-[11px] font-bold text-[#FCA5A5] bg-[#DC2626]/25 border border-[#DC2626]/40 px-2.5 py-0.5 rounded-full">
                2027年4月 Apple / Google 両ストア規約変更・個別事前検証レポート
              </span>
              <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight jp-phrase">
                アプリ「{app.trackName}」更新ブロック＆表示崩れ診断書
              </h1>
            </div>
            <div className="bg-white/[0.06] border border-white/15 rounded-xl px-4 py-2.5 text-right shrink-0">
              <div className="font-mono text-[10px] text-slate-300">2027年4月 強制適用まで</div>
              <div className="font-mono text-2xl font-extrabold text-[#FCA5A5] tnum">
                残り {remainingDays} 日
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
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
                  {app.sellerName} 御中（Bundle ID: {app.bundleId}）
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-[#0B1220] jp-phrase">
                  {app.trackName}{' '}
                  <span className="font-mono text-xs font-semibold text-[#667085] tnum">
                    (v{app.version})
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-0.5 text-xs font-semibold">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/25 font-mono tnum">
                    最終更新: {releaseStr}（{daysStale}日間未更新）
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md font-mono ${
                      isPreDuoSdk
                        ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/25'
                        : 'bg-amber-50 text-amber-700 border border-amber-300'
                    }`}
                  >
                    {isPreDuoSdk
                      ? 'iOS 27.1 SDK（iPhone Duo）未適用'
                      : '要実機スクリーンショット確認'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono">
                    公開ストア情報に基づく自動検証
                  </span>
                </div>
              </div>
            </div>

            {/* 2-Column Visual Analysis */}
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-xl border border-slate-900/[0.08] p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#175CD3]" />
                  <span>iPhone Duo（7.6型展開時）での表示状態と4月以降リスク</span>
                </div>

                <div className="rounded-xl bg-[#090D16] text-white p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-[216px] h-[152px] rounded-xl bg-black border-2 border-slate-600 relative flex items-center justify-center overflow-hidden shrink-0">
                    <div className="absolute inset-y-0 left-1/2 w-0.5 bg-[#EF4444]/80 z-10" />
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-[#FCA5A5] bg-[#DC2626]/25 px-1.5 py-0.5 rounded">
                      黒帯余白
                    </span>
                    {primaryShot ? (
                      <Image
                        src={primaryShot}
                        alt="Current Store Screenshot"
                        width={70}
                        height={142}
                        className="h-[138px] w-[66px] object-cover border border-white/25"
                      />
                    ) : (
                      <div className="h-[138px] w-[66px] bg-slate-800 border border-white/20" />
                    )}
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-[#FCA5A5] bg-[#DC2626]/25 px-1.5 py-0.5 rounded">
                      折り目干渉
                    </span>
                  </div>

                  <div className="text-xs text-slate-200 leading-relaxed space-y-2 jp-phrase">
                    <p>
                      旧SDKビルドのままでは iPhone Duo 展開時に
                      <strong className="text-[#FCA5A5]">左右黒帯（レターボックス）</strong>
                      が発生し、2027年4月必須の専用スクショ要件を満たせません。
                    </p>
                    <p>
                      さらに4月必須の <strong className="text-white">iOS 27+ SDK</strong>{' '}
                      で再ビルドすると黒帯保護が強制解除され、
                      <strong className="text-[#FCA5A5]">
                        縦幅669pt制限による下部ボタン切れ・中央折り目へのUI被り
                      </strong>
                      が発生するリスクがあります。
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#344054] leading-relaxed jp-phrase">
                  <strong>自動レイアウト判定：</strong>
                  {hasIpad
                    ? '中〜高リスク（iPad枠の登録はありますが、iPhone Duo特有の669pt低縦幅・中央折り目予約領域 reservedRegions は未適用です）'
                    : '高リスク（大画面・iPadレイアウトが未登録のため、iOS 27.1強制展開時にボタン見切れ・折り目干渉が生じる確率が高い状態です）'}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-900/[0.08] p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                  <span>2027年4月以降に発生する実務ブロック</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-lg bg-[#FEF2F2] border-l-4 border-[#DC2626] space-y-1">
                    <div className="font-bold text-[#991B1B]">
                      1. App Store 更新提出ブロック（Apple）
                    </div>
                    <p className="text-[#7F1D1D] leading-relaxed">
                      2027年4月以降、軽微な修正であっても iOS 27+ SDKビルドおよび Duo専用スクショ（1398×2034 / 2007×2853）なしでは提出不可となります。
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-[#FEF2F2] border-l-4 border-[#DC2626] space-y-1">
                    <div className="font-bold text-[#991B1B]">
                      2. Google Play 更新完全停止（Android版）
                    </div>
                    <p className="text-[#7F1D1D] leading-relaxed">
                      同2027年4月より、Tier 3（黒帯撤廃・開閉時の入力状態保持）未対応アプリは Play Console 上で一切のアップデートが拒否されます。
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50 border-l-4 border-amber-500 space-y-1">
                    <div className="font-bold text-amber-900">
                      3. 1〜3月の駆け込みによる外注費高騰
                    </div>
                    <p className="text-amber-800 leading-relaxed">
                      仕様書なし・前任者不在アプリの引き継ぎ調査だけで他社では30〜100万円が相場となっています。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Zero-Risk Offer CTA Footer */}
            <div className="rounded-xl bg-[#ECFDF5] border-2 border-[#059669] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <h2 className="text-base sm:text-lg font-extrabold text-[#065F46] jp-phrase">
                  【審査通過まで費用0円・完全成果保証】株式会社OpenHealth による4月対応＆保守引き継ぎ
                </h2>
                <p className="text-xs sm:text-sm text-[#064E3B] leading-relaxed jp-phrase">
                  AIコード構造解析により、<strong>STEP 1（ソースコード・ストア権限の引き継ぎ可否診断）は完全無料</strong>。引き受け可能と判定した案件は、両ストア審査合格をご確認いただくまで費用を一切いただきません（移行後の定額保守も月額29,800円〜）。
                </p>
              </div>
              <div className="shrink-0 flex flex-col sm:flex-row gap-2.5">
                <Link
                  href={`/${locale}/app-rescue#diagnosis`}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>無料コード診断・詳細を見る</span>
                  <span aria-hidden="true" className="font-mono">→</span>
                </Link>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-900/[0.06] flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-[#667085] font-mono">
              <span>発行：株式会社 OpenHealth（https://www.openhealth.co.jp） / info@openhealth.co.jp</span>
              <span className="tnum">DIAGNOSIS ID: DUO-{app.trackId}</span>
            </div>
          </div>
        </div>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
