'use client'

import { useState } from 'react'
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
          <span className="font-mono text-xs sm:text-[13px] font-bold text-white">
            {isJa
              ? 'iPhone Duo（7.6型展開・2007×2853）実機レイアウト検証'
              : 'iPhone Duo (7.6" Unfolded · 2007×2853) Layout Preview'}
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
                ? '現状：専用スクショ未提出＆Google Play Tier 3未達のため、2027年4月以降はアプリ更新がブロックされます。'
                : 'Legacy SDK builds fail April 2027 store update submission gates.')}
            {mode === 'broken' &&
              (isJa
                ? '危険：iOS 27.1 SDKで単純ビルドすると黒帯保護が外れ、折り目分断や669pt高でのボタン見切れが発生します。'
                : 'Recompiling with iOS 27.1 SDK removes black bars and exposes hardcoded UI bugs.')}
            {mode === 'rescued' &&
              (isJa
                ? 'AppRescue改修後：2ペイン最適化・開閉時の状態保持・必須スクショ（1398×2034 / 2007×2853）まで一括適合。'
                : 'Clean split-pane adaptation + required Duo & Play Tier 3 store assets.')}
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

interface InquiryFormProps {
  isJa: boolean
  variant: 'a' | 'b'
}

export function DiagnosisInquiryCard({ isJa, variant }: InquiryFormProps) {
  const [company, setCompany] = useState('')
  const [appUrl, setAppUrl] = useState('')
  const [situation, setSituation] = useState(
    isJa
      ? '当時の開発会社と保守契約が切れている／連絡が取れない'
      : 'No active maintenance contract with original developer'
  )
  const [email, setEmail] = useState('')
  const [submittedBody, setSubmittedBody] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    track(`app_rescue_form_submit_v_${variant}`)

    const subject = isJa
      ? `【無料1枚診断申込】${company} / ${appUrl}`
      : `[Free April 2027 App Audit] ${company} / ${appUrl}`

    const body = isJa
      ? [
          '株式会社OpenHealth AppRescue担当 宛',
          '',
          '以下のアプリについて、2027年4月ストア規約変更（iPhone Duo / Google Play Tier 3）の無料1枚リスク診断書を申し込みます。',
          '',
          `■ 貴社名・屋号：${company}`,
          `■ アプリ名 または ストアURL：${appUrl}`,
          `■ 現在の状況：${situation}`,
          `■ ご担当者メールアドレス：${email}`,
          `■ 流入プラン軸：Variant ${variant.toUpperCase()}`,
        ].join('\n')
      : [
          'To: OpenHealth Inc. AppRescue Engineering Team',
          '',
          `Company: ${company}`,
          `App Name / Store URL: ${appUrl}`,
          `Current Situation: ${situation}`,
          `Contact Email: ${email}`,
          `Variant: ${variant.toUpperCase()}`,
        ].join('\n')

    setSubmittedBody(body)
    const mailto = `mailto:info@openhealth.co.jp?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  const copyBody = async () => {
    if (!submittedBody) return
    await navigator.clipboard.writeText(submittedBody)
    setCopied(true)
    track('app_rescue_form_copy_fallback')
  }

  return (
    <div id="diagnosis" className="bg-white rounded-2xl border border-slate-900/[0.10] shadow-device p-6 sm:p-8">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#059669] bg-[#059669]/[0.08] border border-[#059669]/20 px-2.5 py-0.5 rounded-full">
          {isJa ? 'STEP 1 · 完全無料（0円）' : 'STEP 1 · 100% FREE AUDIT'}
        </span>
        <span className="font-mono text-xs text-[#667085] tnum">
          {isJa ? '翌営業日以内に回答' : '1-Day Turnaround'}
        </span>
      </div>

      <h3 className="text-base sm:text-lg font-extrabold text-[#0B1220] leading-snug jp-phrase">
        {isJa
          ? '無料：御社アプリの「4月停止リスク1枚診断書」'
          : 'Request Your Free 1-Page April 2027 Risk Audit'}
      </h3>
      <p className="text-xs sm:text-sm text-[#475467] mt-1.5 mb-5 leading-relaxed jp-phrase">
        {isJa
          ? '公開ストア情報から表示崩れ・更新ロック対象かを事前診断してお送りします。しつこい営業電話は一切いたしません。'
          : 'Send your App Store / Google Play name or URL. No cold sales calls—receive a visual technical diagnosis within 1 business day.'}
      </p>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-bold text-[#344054] mb-1">
            {isJa ? '貴社名・団体名 *' : 'Company / Organization *'}
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={isJa ? '例：株式会社〇〇ホテルズ' : 'Acme Corp.'}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] focus:outline-none focus:border-[#175CD3]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#344054] mb-1">
            {isJa ? 'アプリ名 または App Store / Google Play URL *' : 'App Name or Store URL *'}
          </label>
          <input
            type="text"
            required
            value={appUrl}
            onChange={(e) => setAppUrl(e.target.value)}
            placeholder={isJa ? '例：〇〇公式会員アプリ' : 'App Name or URL'}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] focus:outline-none focus:border-[#175CD3]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#344054] mb-1">
            {isJa ? '現在の状況 *' : 'Current Situation *'}
          </label>
          <select
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] bg-white focus:outline-none focus:border-[#175CD3]"
          >
            {isJa ? (
              <>
                <option>当時の開発会社と保守契約が切れている／連絡が取れない</option>
                <option>今の開発会社の改修見積もり・月額保守費が高い（乗り換え検討）</option>
                <option>仕様書・ソースコードが揃っているか分からないので確認したい</option>
                <option>Web制作会社・代理店として顧客アプリの黒子（OEM）対応を相談したい</option>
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
          <label className="block text-xs font-bold text-[#344054] mb-1">
            {isJa ? '診断レポート送付先メールアドレス *' : 'Work Email *'}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.co.jp"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1220] font-mono focus:outline-none focus:border-[#175CD3]"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-5 rounded-xl bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-sm transition-colors cursor-pointer"
        >
          {isJa ? '無料で1枚リスク診断書を申し込む →' : 'Request Free 1-Page Audit →'}
        </button>
      </form>

      {submittedBody && (
        <div className="mt-4 p-3.5 rounded-xl bg-[#ECFDF5] border border-[#059669]/30 space-y-2">
          <div className="text-xs font-bold text-[#065F46]">
            {isJa
              ? 'メーラーが起動しない場合は、以下ボタンで内容をコピーして info@openhealth.co.jp 宛にお送りください：'
              : 'If your mail app did not open, copy the text below and email info@openhealth.co.jp:'}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyBody}
              className="px-3 py-1.5 rounded-lg bg-[#059669] text-white text-xs font-bold cursor-pointer"
            >
              {copied
                ? isJa
                  ? 'コピー完了 ✓'
                  : 'Copied ✓'
                : isJa
                  ? '申込テキストをコピー'
                  : 'Copy Inquiry Text'}
            </button>
            <span className="font-mono text-xs text-[#065F46]">info@openhealth.co.jp</span>
          </div>
        </div>
      )}

      <div className="mt-4 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.08] text-xs text-[#475467] leading-relaxed">
        <strong className="text-[#0B1220]">
          {isJa ? '【透明な2段階成果保証ルール】' : '[Transparent 2-Stage Guarantee]'}
        </strong>{' '}
        {isJa
          ? 'STEP 1（無料）でGitソースコードとストア管理権限を確認し「引き受け可能」と判定した案件は、両ストア審査通過をご確認いただくまで改修費0円（万一不通過なら請求なし／全額返金）を契約書で保証します。'
          : 'Once Step 1 (free source & store permission check) confirms eligibility, you pay ¥0 until your updated app passes App Store / Google Play review.'}
      </div>
    </div>
  )
}
