'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { track } from '@vercel/analytics'

type SimulatorMode = 'legacy' | 'broken' | 'rescued'

interface SimulatorProps {
  isJa: boolean
  initialMode?: SimulatorMode
}

function VectorBarcode({ broken = false }: { broken?: boolean }) {
  const widths = [3, 1.5, 4, 1.5, 2, 3.5, 1.5, 2, 4, 1.5, 3, 2, 1.5, 3.5, 2, 1.5, 4, 2]
  return (
    <div className="flex items-center justify-center gap-[3px] h-8" aria-hidden="true">
      {widths.map((w, idx) => {
        const isCenterFault = broken && (idx === 8 || idx === 9)
        return (
          <span
            key={idx}
            style={{ width: `${w}px` }}
            className={`h-full rounded-[1px] ${
              isCenterFault
                ? 'bg-[#DC2626]/35 translate-y-1'
                : 'bg-slate-800'
            }`}
          />
        )
      })}
    </div>
  )
}

export function FoldableSimulator({
  isJa,
  initialMode = 'broken',
}: SimulatorProps) {
  const [mode, setMode] = useState<SimulatorMode>(initialMode)

  const selectMode = (next: SimulatorMode) => {
    setMode(next)
    track(`app_rescue_sim_${next}`)
  }

  return (
    <div className="rounded-2xl bg-[#0B101B] text-white border border-slate-800 shadow-device overflow-hidden">
      {/* Top Bar */}
      <div className="px-5 py-3.5 bg-[#111827] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
          <span className="font-mono text-xs sm:text-[13px] font-bold text-white jp-phrase">
            {isJa
              ? 'iPhone Duo（7.6型展開・2007×2853）公式シミュレータ＋クラウド実機14項目検収'
              : 'iPhone Duo (7.6" Unfolded · 2007×2853) Official Simulator + Cloud Device Check'}
          </span>
        </div>
        <span className="font-mono text-xs text-slate-300 bg-white/[0.06] px-2.5 py-0.5 rounded-md border border-white/10 tnum">
          Xcode 27.1 · Android Tier 3
        </span>
      </div>

      {/* 3 Segmented Interactive Mode Tabs */}
      <div className="p-3 sm:p-3.5 bg-[#0F1624] border-b border-white/10 grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => selectMode('legacy')}
          className={`px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer border ${
            mode === 'legacy'
              ? 'bg-amber-500/15 text-white border-amber-400/70 shadow-sm'
              : 'bg-white/[0.03] text-slate-300 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
          }`}
        >
          <span className="block font-mono text-[11px] font-bold text-amber-300 tnum">
            01 / 旧SDKのまま
          </span>
          <span className="block text-xs sm:text-[13px] font-bold mt-0.5 whitespace-nowrap">
            {isJa ? '現状（左右黒帯）' : 'Legacy Letterbox'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => selectMode('broken')}
          className={`px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer border ${
            mode === 'broken'
              ? 'bg-[#DC2626]/20 text-white border-[#F87171]/80 shadow-sm'
              : 'bg-white/[0.03] text-slate-300 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
          }`}
        >
          <span className="block font-mono text-[11px] font-bold text-[#FCA5A5] tnum">
            02 / 単純再ビルド
          </span>
          <span className="block text-xs sm:text-[13px] font-bold mt-0.5 whitespace-nowrap">
            {isJa ? '4月UI崩壊リスク' : 'Naive Rebuild Bug'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => selectMode('rescued')}
          className={`px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer border ${
            mode === 'rescued'
              ? 'bg-[#059669]/20 text-white border-[#34D399]/80 shadow-sm'
              : 'bg-white/[0.03] text-slate-300 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
          }`}
        >
          <span className="block font-mono text-[11px] font-bold text-[#6EE7B7] tnum">
            03 / AppRescue改修
          </span>
          <span className="block text-xs sm:text-[13px] font-bold mt-0.5 whitespace-nowrap">
            {isJa ? '両ストア審査合格' : 'Rescued & Passed'}
          </span>
        </button>
      </div>

      {/* Simulated 7.6" Unfolded Hardware Stage */}
      <div className="p-5 sm:p-7 bg-obsidian-grid">
        <div className="mx-auto max-w-[520px] aspect-[1.38/1] rounded-[24px] bg-[#030712] p-3 border-[2.5px] border-slate-600 relative shadow-2xl flex items-stretch justify-center overflow-hidden">
          {/* Center Physical Hinge Crease Indicator */}
          <div
            className={`pointer-events-none absolute inset-y-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center ${
              mode === 'broken'
                ? 'w-3 bg-[#DC2626]/20 border-x border-dashed border-[#EF4444]/70'
                : 'w-px bg-slate-400/25'
            }`}
          />

          {/* MODE 1: Legacy Letterboxed (Pure Pitch-Black Pillarboxes) */}
          {mode === 'legacy' && (
            <div className="w-full h-full grid grid-cols-12 bg-[#020409] rounded-[15px] overflow-hidden border border-white/10">
              <div className="col-span-3 flex flex-col items-center justify-center px-2 text-center border-r border-dashed border-amber-400/30 bg-[#05070E]">
                <span className="inline-block font-mono text-[10px] font-bold text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 rounded mb-1.5">
                  黒帯余白
                </span>
                <span className="text-[11px] font-bold text-slate-300 leading-snug whitespace-pre-line">
                  {isJa ? '4月以降は\n更新不可' : 'Blocked in\nApr 2027'}
                </span>
              </div>

              <div className="col-span-6 bg-white text-slate-900 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      MEMBER PASS
                    </span>
                    <span className="font-mono text-[11px] font-extrabold text-[#175CD3] tnum">
                      1,480 pt
                    </span>
                  </div>
                  <div className="text-sm font-extrabold mt-1">
                    {isJa ? '公式会員バーコード' : 'Member Barcode'}
                  </div>
                  <div className="mt-2.5 py-2.5 px-3 rounded-lg bg-slate-50 border border-slate-200">
                    <VectorBarcode />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 bg-slate-50 px-2.5 py-1.5 rounded">
                    <span>{isJa ? '次回予約' : 'Next Visit'}</span>
                    <span className="font-mono font-semibold text-slate-700 tnum">12/24 14:00</span>
                  </div>
                  <div className="py-2 rounded-lg bg-slate-900 text-white text-xs font-bold text-center">
                    {isJa ? '予約・決済へ進む' : 'Proceed to Booking'}
                  </div>
                </div>
              </div>

              <div className="col-span-3 flex flex-col items-center justify-center px-2 text-center border-l border-dashed border-amber-400/30 bg-[#05070E]">
                <span className="inline-block font-mono text-[10px] font-bold text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 rounded mb-1.5">
                  Tier 3 違反
                </span>
                <span className="text-[11px] font-bold text-slate-300 leading-snug whitespace-pre-line">
                  {isJa ? 'Google Play\n審査対象外' : 'Fails Play\nTier 3'}
                </span>
              </div>
            </div>
          )}

          {/* MODE 2: Broken Naive iOS 27.1 Rebuild */}
          {mode === 'broken' && (
            <div className="w-full h-full bg-white text-slate-900 rounded-[15px] p-4 relative flex flex-col justify-between overflow-hidden">
              {/* Header with Occluded Close Button */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 relative z-30">
                <span className="text-xs sm:text-[13px] font-extrabold text-slate-900">
                  {isJa ? '縦長固定UIの強制フルスクリーン化' : 'Forced Stretch on 669pt Height'}
                </span>
                <span className="font-mono text-[11px] font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/40 px-2 py-0.5 rounded-md whitespace-nowrap">
                  {isJa ? '× 閉じるボタン隠れ' : 'Occluded Close ×'}
                </span>
              </div>

              {/* Barcode Split Across Center Crease */}
              <div className="my-auto space-y-2.5 relative z-30">
                <div className="mx-auto w-[88%] p-3 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/60 text-center space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B91C1C]">
                    <span className="font-mono text-[10px] bg-[#DC2626] text-white px-1.5 py-0.5 rounded">
                      折り目干渉
                    </span>
                    <span>
                      {isJa ? '中央の折り目でバーコード・文字が分断' : 'Barcode Split Across Physical Crease'}
                    </span>
                  </div>
                  <div className="bg-white py-2 px-3 rounded-lg border border-[#FCA5A5]">
                    <VectorBarcode broken />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-700">
                  <div className="py-2 px-3 rounded-lg bg-slate-100 border border-slate-200/80 text-center whitespace-nowrap">
                    {isJa ? '開閉で入力データ消失' : 'State lost on fold'}
                  </div>
                  <div className="py-2 px-3 rounded-lg bg-slate-100 border border-slate-200/80 text-center whitespace-nowrap">
                    {isJa ? '縦バー化でUI位置ズレ' : 'Vertical rail shift'}
                  </div>
                </div>
              </div>

              {/* Clearly Demonstrated Clipped Bottom CTA */}
              <div className="pt-2 relative z-30 space-y-1.5">
                <div className="text-center">
                  <span className="inline-block font-mono text-[11px] font-bold text-white bg-[#B91C1C] px-2.5 py-0.5 rounded-full shadow-sm">
                    {isJa
                      ? '▼ 縦幅669pt制限で下部の決済ボタンが画面外へ見切れ'
                      : '▼ Checkout CTA Clipped Below 669pt Viewport'}
                  </span>
                </div>
                <div className="-mb-7 py-3 rounded-t-xl bg-slate-900/90 border-2 border-dashed border-[#EF4444] text-white/60 text-xs font-bold text-center">
                  {isJa ? '予約・決済を確定する（タップ不能）' : 'Confirm Payment (Unreachable)'}
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: Rescued Adaptive 2-Pane Layout */}
          {mode === 'rescued' && (
            <div className="w-full h-full bg-[#F1F5F9] text-slate-900 rounded-[15px] p-3.5 grid grid-cols-2 gap-3.5 overflow-hidden">
              {/* Left Pane */}
              <div className="bg-white rounded-xl p-3.5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] font-bold text-[#175CD3] bg-[#175CD3]/10 px-2 py-0.5 rounded whitespace-nowrap">
                      LEFT PANE
                    </span>
                    <span className="font-mono text-[10px] text-[#059669] font-bold whitespace-nowrap">
                      ✓ Safe Area
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between mt-2.5">
                    <span className="text-[13px] font-extrabold text-slate-900">
                      {isJa ? '会員証・ポイント' : 'Member Pass'}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-[#175CD3] tnum">
                      1,480 pt
                    </span>
                  </div>
                  <div className="mt-2.5 py-2.5 px-2 rounded-lg bg-slate-50 border border-slate-200">
                    <VectorBarcode />
                  </div>
                </div>

                <div className="py-1.5 px-2.5 rounded-lg bg-[#ECFDF5] text-[#065F46] text-[11px] font-bold text-center whitespace-nowrap">
                  {isJa ? '✓ 折り目干渉ゼロ・読取確実' : '✓ Zero Crease Distortion'}
                </div>
              </div>

              {/* Right Pane */}
              <div className="bg-white rounded-xl p-3.5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] font-bold text-[#059669] bg-[#059669]/10 px-2 py-0.5 rounded whitespace-nowrap">
                      RIGHT PANE
                    </span>
                    <span className="font-mono text-[10px] text-[#059669] font-bold whitespace-nowrap">
                      ✓ Tier 3 適合
                    </span>
                  </div>
                  <div className="text-[13px] font-extrabold text-slate-900">
                    {isJa ? '予約・決済フォーム' : 'Booking & Checkout'}
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1 text-[11px]">
                    <div className="flex justify-between text-slate-600">
                      <span>{isJa ? '日時' : 'Date'}</span>
                      <span className="font-mono font-bold text-slate-900 tnum">12/24 14:00</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>{isJa ? '状態保持' : 'State'}</span>
                      <span className="font-bold text-[#059669]">
                        {isJa ? '開閉しても維持' : 'Preserved'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="py-2.5 rounded-lg bg-[#175CD3] text-white text-xs font-bold text-center shadow-xs whitespace-nowrap">
                  {isJa ? '予約・決済を確定する ✓' : 'Confirm Booking ✓'}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Status Caption Footer */}
        <div className="mt-4 px-4 py-3 rounded-xl bg-white/[0.06] border border-white/12 text-xs sm:text-[13px] text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="leading-relaxed jp-phrase">
            {mode === 'legacy' &&
              (isJa
                ? '現状：旧iOS SDKやGoogle Play Tier 3未達のままでは、2027年4月以降のアップデートを提出できません。'
                : 'Legacy SDK builds fail April 2027 store update submission gates.')}
            {mode === 'broken' &&
              (isJa
                ? '危険：iOS 27.1 SDKで単純ビルドすると黒帯保護が外れ、折り目分断や669pt高でのボタン見切れが発生します。'
                : 'Recompiling with iOS 27.1 SDK removes black bars and exposes hardcoded UI bugs.')}
            {mode === 'rescued' &&
              (isJa
                ? 'AppRescue改修後：2ペイン表示と開閉時の状態保持に対応し、iOS 27.1以降のSDKでビルドした場合に必須となるDuoスクリーンショットも用意。'
                : 'Split-pane layouts preserve state when folded. Duo screenshots are included for builds using the iOS 27.1 SDK or later.')}
          </span>
          <span
            className={`font-mono text-[11px] font-bold px-2.5 py-1 rounded-md shrink-0 self-start sm:self-auto tnum ${
              mode === 'rescued'
                ? 'bg-[#059669]/30 text-[#6EE7B7] border border-[#34D399]/40'
                : 'bg-[#DC2626]/30 text-[#FCA5A5] border border-[#F87171]/40'
            }`}
          >
            {mode === 'rescued' ? '✓ STORE READY' : '✕ BLOCKED 2027.04'}
          </span>
        </div>
      </div>
    </div>
  )
}

const INQUIRY_ENDPOINT = 'https://apprescue-inquiry.kaisatsu-dev.workers.dev/requests'

interface InquiryFormProps {
  isJa: boolean
  variant: 'a' | 'b'
  initialApp?: string
  initialCompany?: string
}

export function DiagnosisShareToolbar({
  trackId,
  trackName,
  version,
  minimumOsVersion,
  statusSummary,
}: {
  trackId: number
  trackName: string
  version: string
  minimumOsVersion: string
  statusSummary: string
}) {
  const [copiedShare, setCopiedShare] = useState(false)

  useEffect(() => {
    let sent = false
    const emitHumanView = () => {
      if (sent) return
      sent = true
      track('app_rescue_diagnosis_human_view', {
        trackId: String(trackId),
      })
    }
    const timer = window.setTimeout(emitHumanView, 4000)
    const onScroll = () => {
      if (window.scrollY > 120) {
        emitHumanView()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [trackId, trackName])

  const handleCopyShare = async () => {
    const shareUrl = `https://www.openhealth.co.jp/ja/app-rescue/diagnosis?id=${trackId}`
    const summary = [
      `【社内確認用】公式iOSアプリ「${trackName}」（v${version} / MinimumOS: iOS ${minimumOsVersion}）の2027年春・4月ストア提出要件照合メモ`,
      `・公開メタデータ判定：${statusSummary}`,
      `・技術照合シートURL：${shareUrl}`,
      `・無料一次コード確認・検収後払い詳細：https://www.openhealth.co.jp/ja/app-rescue`,
    ].join('\n')
    await navigator.clipboard.writeText(summary)
    setCopiedShare(true)
    track('app_rescue_diagnosis_internal_share_copy')
  }

  return (
    <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="text-xs text-[#1E3A8A] leading-relaxed jp-phrase">
        <strong>社内稟議・情報システム部門・開発委託先への共有用：</strong>
        Slack / Teams / メールにそのまま貼れる「技術照合サマリー＋本シートURL」を1クリックでコピーできます。
      </div>
      <button
        type="button"
        onClick={handleCopyShare}
        className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#175CD3] hover:bg-[#1849A9] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
      >
        {copiedShare ? '社内共有テキストをコピー済 ✓' : '社内共有用サマリー＆URLをコピー'}
      </button>
    </div>
  )
}

interface LookupResultItem {
  trackId: number
  trackName: string
  sellerName: string
  bundleId: string
  version: string
  minimumOsVersion: string
  releaseDate: string
  artworkUrl100: string
  hasIpadScreenshots: boolean
  cohort: 'blocked_now' | 'spring_2027' | 'april_2027_sdk' | 'low_risk'
}

export function LiveAppStoreChecker({ isJa }: { isJa: boolean }) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState<LookupResultItem[]>([])
  const [searched, setSearched] = useState(false)

  const executeLookup = async (searchValue: string) => {
    const trimmed = searchValue.trim()
    if (trimmed.length < 2) return
    setLoading(true)
    setSearched(true)
    track('app_rescue_live_checker_search')
    try {
      const res = await fetch(`/api/app-lookup?q=${encodeURIComponent(trimmed)}`)
      if (!res.ok) {
        setItems([])
        return
      }
      const data: unknown = await res.json()
      if (
        typeof data === 'object' &&
        data !== null &&
        'items' in data &&
        Array.isArray((data as { items: unknown }).items)
      ) {
        setItems((data as { items: LookupResultItem[] }).items)
      } else {
        setItems([])
      }
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await executeLookup(query)
  }

  const badgeForCohort = (cohort: LookupResultItem['cohort']) => {
    switch (cohort) {
      case 'blocked_now':
        return {
          text: isJa ? '現在すでに再提出不可 (MinOS < 13)' : 'Blocked Now (MinOS < 13)',
          cls: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/30',
        }
      case 'spring_2027':
        return {
          text: isJa ? '2027年春 ITMS-90068 対象 (MinOS < 15)' : 'Spring 2027 Gate (MinOS < 15)',
          cls: 'bg-amber-50 text-amber-800 border-amber-300',
        }
      case 'april_2027_sdk':
        return {
          text: isJa ? '2027年4月 iOS 27 SDK 再ビルド対象' : 'April 2027 iOS 27 SDK Required',
          cls: 'bg-amber-50 text-amber-800 border-amber-300',
        }
      case 'low_risk':
        return {
          text: isJa ? '直近ビルド・最低OS要件クリア済' : 'Recent Build · MinOS Passed',
          cls: 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/30',
        }
    }
  }

  return (
    <div
      id="live-checker"
      className="scroll-mt-24 rounded-2xl bg-[#090D16] text-white border border-slate-800 shadow-device p-5 sm:p-7 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#6EE7B7]">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span>LIVE APP STORE METADATA INSPECTOR（登録不要・即時照合）</span>
          </div>
          <h3 className="text-base sm:text-xl font-extrabold tracking-tight jp-phrase">
            {isJa
              ? '3秒セルフチェック：アプリ名またはApp Store URLで「次回更新ブロック有無」を即時照合'
              : 'Instant Live Check: Verify Any iOS App Against Spring & April 2027 Submission Gates'}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setQuery('6756692818')
            void executeLookup('6756692818')
          }}
          className="font-mono text-[11px] text-slate-300 hover:text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 px-3 py-1.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          {isJa ? 'サンプル：自社アプリ Plates（適合済例）で試す' : 'Try Sample: Plates (Compliant)'}
        </button>
      </div>

      <form onSubmit={onFormSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isJa
              ? 'アプリ名、運営企業名、または https://apps.apple.com/.../id... を入力'
              : 'Enter app name, company, or App Store URL / Track ID'
          }
          className="flex-1 px-4 py-3 rounded-xl bg-white/[0.08] border border-white/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#3B82F6]"
        />
        <button
          type="submit"
          disabled={loading || query.trim().length < 2}
          className="px-6 py-3 rounded-xl bg-[#175CD3] hover:bg-[#1849A9] disabled:opacity-50 text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          {loading
            ? isJa
              ? 'App Store照合中...'
              : 'Checking...'
            : isJa
              ? '公開メタデータを照合 →'
              : 'Inspect Metadata →'}
        </button>
      </form>

      {searched && !loading && items.length === 0 && (
        <div className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3 text-xs text-slate-300">
          {isJa
            ? '日本のApp Store公開情報から該当アプリが見つかりませんでした。上部フォームよりURLをお送りいただければ個別調査いたします。'
            : 'No matching Japanese App Store listing found. Submit the form above for a manual check.'}
        </div>
      )}

      {items.length > 0 && (
        <div className="grid gap-2.5 pt-1">
          {items.map((item) => {
            const badge = badgeForCohort(item.cohort)
            return (
              <div
                key={item.trackId}
                className="rounded-xl bg-white text-[#0B1220] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.artworkUrl100}
                    alt={item.trackName}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl border border-slate-900/[0.08] shrink-0 object-cover"
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-sm text-[#0B1220] truncate max-w-[280px] sm:max-w-[360px]">
                        {item.trackName}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border ${badge.cls}`}
                      >
                        {badge.text}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-[#475467] flex flex-wrap gap-x-3 gap-y-0.5 tnum">
                      <span>v{item.version}</span>
                      <span>MinimumOS: iOS {item.minimumOsVersion}</span>
                      <span>最終更新: {item.releaseDate}</span>
                      <span className="truncate max-w-[220px]">{item.sellerName}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={`/${isJa ? 'ja' : 'en'}/app-rescue/diagnosis?id=${item.trackId}`}
                  onClick={() => track('app_rescue_live_checker_open_report')}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#0B1220] hover:bg-[#1E293B] text-white font-bold text-xs px-4 py-2.5 rounded-xl whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{isJa ? '1枚技術照合シートを開く' : 'Open Full Audit'}</span>
                  <span aria-hidden="true" className="font-mono">→</span>
                </a>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function DiagnosisInquiryCard({
  isJa,
  variant,
  initialApp = '',
  initialCompany = '',
}: InquiryFormProps) {
  const [company, setCompany] = useState(initialCompany)
  const [appUrl, setAppUrl] = useState(initialApp)
  const [situation, setSituation] = useState('')
  const [email, setEmail] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [accepted, setAccepted] = useState<{ email: string; receipt: string } | null>(null)
  const attempt = useRef<{ payload: string; requestId: string } | null>(null)
  const formId = useId()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSending) return

    const payload = {
      app: appUrl.trim(),
      email: email.trim(),
      company: company.trim(),
      situation,
      variant,
      locale: isJa ? 'ja' : 'en',
      website: new FormData(e.currentTarget).get('website') ?? '',
    }
    const serialized = JSON.stringify(payload)
    const analytics = {
      variant,
      prefilled: initialApp || initialCompany ? 'yes' : 'no',
      segment: situation.includes('OEM') ? 'oem_agency' : 'direct',
    }

    setIsSending(true)
    setFailed(false)
    let receipt: string | undefined
    try {
      // Reuse the ID if a retry sends the same data after a lost response.
      if (attempt.current?.payload !== serialized) {
        attempt.current = { payload: serialized, requestId: crypto.randomUUID() }
      }
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, requestId: attempt.current.requestId }),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Inquiry submission failed')
      const result = await response.json()
      if (typeof result?.receipt !== 'string' || !/^AR-[2-9A-HJ-NP-Z]{8}$/.test(result.receipt)) {
        throw new Error('Missing or invalid inquiry receipt')
      }
      receipt = result.receipt
    } catch {
      setFailed(true)
    } finally {
      setIsSending(false)
    }

    if (receipt) setAccepted({ email: payload.email, receipt })
    track(receipt ? 'app_rescue_request_accepted' : 'app_rescue_request_failed', analytics)
  }

  return (
    <div
      id="diagnosis"
      className="scroll-mt-24 bg-white rounded-2xl border border-slate-900/[0.10] shadow-device p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#059669] bg-[#059669]/[0.08] border border-[#059669]/20 px-2.5 py-0.5 rounded-full">
          {isJa ? 'STEP 1 · 完全無料（0円）' : 'STEP 1 · 100% FREE AUDIT'}
        </span>
        <span className="font-mono text-[11px] font-bold text-[#175CD3] bg-[#175CD3]/[0.08] border border-[#175CD3]/20 px-2.5 py-0.5 rounded-full">
          {isJa ? 'Zoom商談不要・メール＆ドキュメント完結' : 'Zero-Zoom · 100% Async Text'}
        </span>
      </div>

      <h3 className="text-base sm:text-lg font-extrabold text-[#0B1220] leading-snug jp-phrase">
        {isJa
          ? '無料：御社アプリの「次回更新リスク」診断書（翌営業日までにメール送付）'
          : 'Free Audit for Your App’s Next Update'}
      </h3>
      <p className="text-xs sm:text-sm text-[#475467] mt-1.5 mb-3.5 leading-relaxed jp-phrase">
        {isJa
          ? '公開ストア情報から表示崩れ・更新ロック対象かを事前診断してお送りします。しつこい営業電話や事前Zoomヒアリングは一切ございません。'
          : 'Send your App Store / Google Play name or URL. Zero sales calls or Zoom meetings—receive a written technical diagnosis within 1 business day.'}
      </p>
      <div className="mb-4 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08] px-3.5 py-2.5 text-[11.5px] text-[#344054] leading-relaxed jp-phrase">
        <strong className="text-[#0B1220]">
          {isJa ? 'コード未回収でもURLだけで相談OK：' : 'URL-Only Zero-Friction Start: '}
        </strong>
        {isJa
          ? 'ストアURLのみで公開リスク診断書＋前任開発元への引継確認テンプレ（Web制作会社様には貴社名義の白ラベル提案用診断PDF）を無償送付。原則メール完結（ご希望時のみ15分通話も可）。'
          : 'Start with just your store URL for a free risk audit & handover checklist (or white-label client PDF for Web agencies). Completed asynchronously via email.'}
      </div>

      {accepted ? (
        <div role="status" className="rounded-xl bg-[#059669]/[0.08] border border-[#059669]/20 p-4 space-y-2 text-sm text-[#0B1220] break-words">
          <p className="font-bold">
            {isJa ? '受付番号' : 'Receipt number'} <span className="font-mono">{accepted.receipt}</span>
          </p>
          <p>
            {isJa
              ? `お申し込みを受け付けました。翌営業日までに ${accepted.email} へ診断書をお送りします。`
              : `We received your request. We’ll email the audit to ${accepted.email} by the next business day.`}
          </p>
          <p>
            {isJa
              ? '公開ストア情報を確認し、次回更新に必要な対応と引き継ぎの進め方をご案内します。'
              : 'We’ll check your public store listing and explain what your next update and handover will require.'}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <fieldset disabled={isSending} className="min-w-0 space-y-3.5">
            <div>
              <label htmlFor={`${formId}-company`} className="block text-xs font-bold text-[#344054] mb-1">
                {isJa ? '貴社名・団体名（任意）' : 'Company / Organization (optional)'}
              </label>
              <input
                id={`${formId}-company`}
                maxLength={200}
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={isJa ? '例：株式会社〇〇ホテルズ' : 'Acme Corp.'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] focus:outline-none focus:border-[#175CD3]"
              />
            </div>

            <div>
              <label htmlFor={`${formId}-app`} className="block text-xs font-bold text-[#344054] mb-1">
                {isJa ? 'アプリ名 または App Store / Google Play URL *' : 'App Name or Store URL *'}
              </label>
              <input
                id={`${formId}-app`}
                maxLength={300}
                type="text"
                required
                value={appUrl}
                onChange={(e) => setAppUrl(e.target.value)}
                placeholder={isJa ? '例：〇〇公式会員アプリ' : 'App Name or URL'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] focus:outline-none focus:border-[#175CD3]"
              />
            </div>

            <div>
              <label htmlFor={`${formId}-situation`} className="block text-xs font-bold text-[#344054] mb-1">
                {isJa ? '現在の状況（任意）' : 'Current Situation (optional)'}
              </label>
              <select
                id={`${formId}-situation`}
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] bg-white focus:outline-none focus:border-[#175CD3]"
              >
                <option value="">{isJa ? '選択してください（任意）' : 'Select an option (optional)'}</option>
                {isJa ? (
                  <>
                    <option>当時の開発会社と保守契約が切れている／連絡が取れない</option>
                    <option>ソースコードや署名鍵が揃っているか不明なので引き継ぎ確認方法から知りたい</option>
                    <option>今の開発会社の改修見積もり・月額保守費が高い（乗り換え検討）</option>
                    <option>Web制作会社・代理店として顧問先アプリの白ラベル無料診断PDF・OEM提携を相談したい</option>
                  </>
                ) : (
                  <>
                    <option>No active maintenance contract with original developer</option>
                    <option>Current agency quote / monthly retainer is too expensive</option>
                    <option>Unsure about source code / store account handover status</option>
                    <option>Agency / OEM partnership inquiry</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label htmlFor={`${formId}-email`} className="block text-xs font-bold text-[#344054] mb-1">
                {isJa ? '診断レポート送付先メールアドレス *' : 'Work Email *'}
              </label>
              <input
                id={`${formId}-email`}
                maxLength={254}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.co.jp"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] font-mono focus:outline-none focus:border-[#175CD3]"
              />
            </div>

            <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Website" />
            </div>

            {failed && (
              <p role="alert" className="text-sm text-[#B91C1C] break-words">
                {isJa ? '送信できませんでした。もう一度お試しいただくか、' : 'Your request was not sent. Try again or email '}
                <a href="mailto:info@openhealth.co.jp" className="underline">info@openhealth.co.jp</a>
                {isJa ? ' へご連絡ください。' : '.'}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {isSending
                ? (isJa ? '送信中…' : 'Sending…')
                : (isJa ? '無料で診断を申し込む' : 'Request a free audit')}
            </button>
          </fieldset>
          <p className="mt-2 text-xs text-[#475467] leading-relaxed jp-phrase">
            {isJa ? '送信内容は診断とご連絡にのみ使います。' : 'We use your submission only for the audit and to contact you. '}
            <Link href={`/${isJa ? 'ja' : 'en'}/privacy-policy`} className="text-[#175CD3] underline">
              {isJa ? 'プライバシーポリシー' : 'Privacy Policy'}
            </Link>
          </p>
        </form>
      )}

      <div className="mt-4 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.08] text-xs text-[#475467] leading-relaxed jp-phrase">
        <strong className="text-[#0B1220]">
          {isJa ? '【透明な検収後払いルール】' : '[Transparent Post-Approval Billing]'}
        </strong>{' '}
        {isJa
          ? 'STEP 1（無料一次確認）で現行ソースコードのビルド再現性とストア管理権限を確認し「定額引き受け可能」と合意した案件は、着手金0円・ストア審査承認および14項目ストア適合・検収確認表（Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境［Remote TestKit等］による検証）の充足をご確認いただくまで改修費をご請求いたしません。'
          : 'Once Step 1 confirms build reproducibility and store permissions, you pay ¥0 upfront until your updated app passes our 14-point official simulator + cloud-device verification and store review.'}
      </div>
    </div>
  )
}
