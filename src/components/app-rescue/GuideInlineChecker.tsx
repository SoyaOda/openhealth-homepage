'use client'

import { useState } from 'react'
import Link from 'next/link'
import { track } from '@vercel/analytics'
import { type Locale } from '@/lib/i18n'

interface GuideLookupItem {
  readonly trackId: number
  readonly trackName: string
  readonly sellerName: string
  readonly bundleId: string
  readonly version: string
  readonly minimumOsVersion: string
  readonly releaseDate: string
  readonly artworkUrl100: string
  readonly hasIpadScreenshots: boolean
  readonly cohort: 'blocked_now' | 'spring_2027' | 'april_2027_sdk' | 'low_risk'
}

interface GuideInlineCheckerProps {
  readonly lang: Locale
}

const SAMPLE_TRACK_ID = '6756692818'

export default function GuideInlineChecker({ lang }: GuideInlineCheckerProps) {
  const isJa = lang !== 'en'
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState<readonly GuideLookupItem[]>([])
  const [searched, setSearched] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const runLookup = async (rawInput: string) => {
    const trimmed = rawInput.trim()
    if (trimmed.length < 2) {
      return
    }
    setLoading(true)
    setSearched(true)
    setErrorMessage(null)
    track('guide_inline_checker_search')

    try {
      const response = await fetch(`/api/app-lookup?q=${encodeURIComponent(trimmed)}`)
      if (!response.ok) {
        setItems([])
        setErrorMessage(
          isJa
            ? 'App Store公開APIへの照合が一時的に失敗しました。時間をおいて再度お試しください。'
            : 'Temporary App Store lookup error. Please retry shortly.'
        )
        return
      }
      const data: unknown = await response.json()
      if (
        typeof data === 'object' &&
        data !== null &&
        'items' in data &&
        Array.isArray((data as { items: unknown }).items)
      ) {
        setItems((data as { items: GuideLookupItem[] }).items)
      } else {
        setItems([])
      }
    } catch {
      setItems([])
      setErrorMessage(
        isJa
          ? '通信エラーが発生しました。ネットワーク接続をご確認のうえ再実行してください。'
          : 'Network error while querying App Store metadata.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await runLookup(query)
  }

  const resolveStatusBadge = (cohort: GuideLookupItem['cohort']) => {
    switch (cohort) {
      case 'blocked_now':
        return {
          label: isJa
            ? 'MinimumOS < 13.0 現行提出ブロック対象'
            : 'MinimumOS < 13.0 · Currently Blocked',
          className: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/30',
        }
      case 'spring_2027':
        return {
          label: isJa
            ? 'MinimumOS < 15.0 2027年春ITMS-90068対象'
            : 'MinimumOS < 15.0 · Spring 2027 ITMS-90068',
          className: 'bg-amber-50 text-amber-800 border-amber-300',
        }
      case 'april_2027_sdk':
        return {
          label: isJa
            ? '2027年4月 iOS 27 SDK・iPhone Duo確認対象'
            : 'April 2027 iOS 27 SDK & iPhone Duo Check',
          className: 'bg-[#EFF6FF] text-[#175CD3] border-[#175CD3]/30',
        }
      case 'low_risk':
        return {
          label: isJa
            ? 'MinimumOS 15.0+ 適合・2027年4月 iOS 27 SDK・iPhone Duo確認対象'
            : 'MinOS 15.0+ Passed · Verify iOS 27 SDK & Duo UI',
          className: 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/30',
        }
    }
  }

  return (
    <div className="rounded-2xl bg-[#090D16] text-white border border-slate-800 shadow-whisper p-5 sm:p-6 space-y-4">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold text-[#6EE7B7]">
            <span className="h-2 w-2 rounded-full bg-[#059669] shrink-0" />
            <span>
              {isJa
                ? 'INLINE 3-SEC METADATA CHECKER · 登録不要・その場で即時照合'
                : 'INLINE 3-SEC METADATA CHECKER · ZERO SIGNUP'}
            </span>
          </div>
          <h3 className="text-sm sm:text-lg font-extrabold tracking-tight leading-snug text-white jp-phrase">
            {isJa
              ? '記事を読みながら3秒確認：貴社・顧問先iOSアプリの MinimumOSVersion と最終更新日を即時照合'
              : 'Instant 3-Second Check: Inspect Live MinimumOSVersion & Last Build Date'}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => {
            setQuery(SAMPLE_TRACK_ID)
            void runLookup(SAMPLE_TRACK_ID)
          }}
          className="font-mono text-[11px] text-slate-300 hover:text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 px-3 py-1.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto shrink-0 tnum"
        >
          {isJa ? 'サンプル照合（Plates）' : 'Try Sample (Plates)'}
        </button>
      </div>

      {/* Single Low-Friction Input Row */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor="guide-inline-app-query" className="sr-only">
          {isJa ? 'アプリ名、Track ID、またはApp Store URL' : 'App Name, Track ID, or App Store URL'}
        </label>
        <input
          id="guide-inline-app-query"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isJa
              ? '例: スマホDE診察券 または App Store URL'
              : 'e.g., App Name, Track ID, or App Store URL'
          }
          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/[0.08] border border-white/20 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#175CD3]"
        />
        <button
          type="submit"
          disabled={loading || query.trim().length < 2}
          className="px-5 py-2.5 rounded-xl bg-[#175CD3] hover:bg-[#1849A9] disabled:opacity-50 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {loading
            ? isJa
              ? '照合中...'
              : 'Checking...'
            : isJa
              ? '3秒無料照合'
              : '3-Sec Free Check'}
        </button>
      </form>

      {/* Low-Friction Manifest / NDA Pre-Triage Note */}
      <p className="text-[11px] sm:text-xs text-slate-300 leading-[1.7] jp-phrase">
        {isJa
          ? '※面談不要・設定ファイルのみ（Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml）の先行60秒診断または差し入れ型NDA後の無料コード静的診断に対応'
          : 'Zero-Zoom async: supports 60-sec manifest-only pre-triage (Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml) or full free static code triage after a 1-way Confidentiality Pledge.'}
      </p>

      {/* Error State */}
      {errorMessage && (
        <div className="rounded-xl bg-[#DC2626]/15 border border-[#DC2626]/40 px-3.5 py-2.5 text-xs text-[#FCA5A5] jp-phrase">
          {errorMessage}
        </div>
      )}

      {/* Empty Search Result State */}
      {searched && !loading && !errorMessage && items.length === 0 && (
        <div className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <span className="jp-phrase">
            {isJa
              ? '日本App Storeの公開検索で一致するアプリが見つかりませんでした（Android専用アプリや非公開・限定配信アプリも個別診断可能です）。'
              : 'No matching Japanese App Store listing found. Android-only or unlisted apps can be checked directly.'}
          </span>
          <Link
            href={`/${lang}/app-rescue?app=${encodeURIComponent(query.trim())}#diagnosis`}
            className="inline-flex items-center justify-center bg-white text-[#0B1220] hover:bg-slate-100 font-bold text-xs px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            {isJa ? '無料で個別照合を依頼 →' : 'Request Free Manual Check →'}
          </Link>
        </div>
      )}

      {/* Real-Time Fetched App Results */}
      {items.length > 0 && (
        <div className="grid gap-3 pt-0.5">
          {items.map((app) => {
            const status = resolveStatusBadge(app.cohort)
            return (
              <div
                key={app.trackId}
                className="rounded-xl bg-white text-[#0B1220] border border-slate-200 p-3.5 sm:p-4 space-y-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={app.artworkUrl100}
                    alt={app.trackName}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-xl border border-slate-900/[0.08] shrink-0 object-cover bg-slate-50"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-extrabold text-xs sm:text-sm text-[#0B1220] leading-snug jp-phrase">
                        {app.trackName}
                      </span>
                      <span
                        className={`font-mono text-[10.5px] sm:text-[11px] font-bold px-2 py-0.5 rounded border leading-tight tnum ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div className="font-mono text-[11px] text-[#344054] flex flex-wrap gap-x-3 gap-y-0.5 tnum">
                      <span>v{app.version}</span>
                      <span className="font-semibold text-[#0B1220]">
                        MinimumOS: iOS {app.minimumOsVersion}
                      </span>
                      <span>
                        {isJa ? `最終更新: ${app.releaseDate}` : `Updated: ${app.releaseDate}`}
                      </span>
                      {app.sellerName && (
                        <span className="text-[#667085] truncate max-w-[220px]">
                          {app.sellerName}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2 Low-Friction Action CTAs + 60-Sec Manifest Note */}
                <div className="pt-2.5 border-t border-slate-900/[0.08] space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Link
                      href={`/${lang}/app-rescue/diagnosis?id=${app.trackId}`}
                      onClick={() => track('guide_inline_checker_open_diagnosis')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#090D16] hover:bg-[#1E293B] text-white font-bold text-xs px-3.5 py-2.5 rounded-lg transition-colors text-center"
                    >
                      <span>
                        {isJa
                          ? '1枚技術照合シート（印刷・共有用）を開く →'
                          : 'Open Printable Verification Sheet →'}
                      </span>
                    </Link>
                    <Link
                      href={`/${lang}/app-rescue?app=${encodeURIComponent(app.trackName)}#diagnosis`}
                      onClick={() => track('guide_inline_checker_jump_triage')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs px-3.5 py-2.5 rounded-lg transition-colors text-center"
                    >
                      <span>
                        {isJa
                          ? '面談不要・0円コード静的診断へ進む →'
                          : 'Zero-Zoom Free Static Code Triage →'}
                      </span>
                    </Link>
                  </div>
                  <p className="text-[11px] text-[#475467] leading-[1.65] jp-phrase">
                    {isJa
                      ? '面談不要・設定ファイルのみ（Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml）の先行60秒診断または差し入れ型NDA後の無料コード静的診断に対応'
                      : 'Supports 60-sec manifest-only pre-triage (Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml) or full free static code triage under a 1-way Confidentiality Pledge.'}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
