import type { Metadata } from 'next'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { type Locale } from '@/lib/i18n'

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await props.params
  const isJa = lang !== 'en'
  return {
    title: isJa
      ? 'STEP 1 無料一次コード診断書 ＆ STEP 2 14項目ストア適合・検収確認表（実物サンプル）| OpenHealth AppRescue'
      : 'Sample STEP 1 Static Triage Report & STEP 2 14-Point Store Acceptance Checklist | OpenHealth AppRescue',
    description: isJa
      ? '株式会社OpenHealthのAppRescue 2027において、Zoom商談不要・メール＆ドキュメント完結でご契約前（0円）にお渡しする「一次コード構成・ビルド診断書」および検収基準となる「14項目ストア適合・検収確認表（公式シミュレータ＋クラウド実機検証）」の実物サンプルを公開しています。'
      : 'View an actual anonymized STEP 1 static repository audit report and 14-point official simulator & cloud-device store acceptance checklist delivered asynchronously before any billing.',
    alternates: {
      canonical: `/${lang}/app-rescue/sample-report`,
      languages: {
        ja: '/ja/app-rescue/sample-report',
        en: '/en/app-rescue/sample-report',
      },
    },
  }
}

const CHECKLIST_ITEMS = [
  {
    id: 'iOS-01',
    gate: 'ITMS-90068',
    item: 'IPHONEOS_DEPLOYMENT_TARGET および全 CocoaPods / SwiftPM 依存ターゲットを iOS 15.0 以上へ統一し警告ゼロでアーカイブ完了',
  },
  {
    id: 'iOS-02',
    gate: 'ITMS-90809',
    item: '生成バイナリ（Mach-O シンボル）内に非推奨 UIWebView 参照が 0 件であることを nm / otool で機械検証',
  },
  {
    id: 'iOS-03',
    gate: 'Xcode 27 SDK',
    item: 'Xcode 27.1 / iOS 27+ SDK ビルドで UIApplicationSceneManifest（UIScene ライフサイクル）を有効化し旧黒帯モードを解除',
  },
  {
    id: 'iOS-04',
    gate: 'Duo 669pt UI',
    item: 'iPhone Duo 内側 7.6型（論理縦幅 669pt）展開時に、全主要画面の下部CTAボタンが見切れずタップ・スクロール到達可能',
  },
  {
    id: 'iOS-05',
    gate: 'Duo Crease',
    item: '中央ヒンジ領域に会員バーコード・QRコード・主要入力欄が分断配置されないよう Safe Area / 2ペイン余白を確保',
  },
  {
    id: 'iOS-06',
    gate: 'Duo Assets',
    itemEn: 'Generate and submit iPhone Duo screenshots (outer 1398×2034 / inner 2007×2853) for builds using the iOS 27.1 SDK or later.',
    item: 'iOS 27.1以降のSDKでビルドした場合に必須となる iPhone Duo 専用スクリーンショット（外側 1398×2034 / 内側 2007×2853）を生成・提出完了',
  },
  {
    id: 'iOS-07',
    gate: 'App Review',
    item: 'App Store Connect 審査を通過し「Ready for Distribution（配信準備完了）」または公開承認ステータスを確認',
  },
  {
    id: 'AND-01',
    gate: 'API Level 35+',
    item: 'build.gradle(.kts) の compileSdk / targetSdk を Google Play 現行必須 API レベル（35以上）へ引き上げビルド成功',
  },
  {
    id: 'AND-02',
    gate: 'Tier 3 Unlock',
    item: 'AndroidManifest.xml 内の固定縦画面ロック（screenOrientation="portrait"）および resizeableActivity="false" を撤廃',
  },
  {
    id: 'AND-03',
    gate: 'Tier 3 Letterbox',
    item: '折りたたみ大画面（展開時）およびタブレット横画面において左右黒帯（レターボックス）なしで全域レンダリングを確認',
  },
  {
    id: 'AND-04',
    gate: 'State Retention',
    item: 'フォーム入力・予約選択・決済画面の途中で端末を開閉（Configuration Change）しても入力データとスクロール位置を保持',
  },
  {
    id: 'AND-05',
    gate: 'Multi-Window',
    item: 'Android マルチウィンドウ（画面分割 50:50 / 70:30）リサイズ時にクラッシュおよび操作不能UIが発生しないことを確認',
  },
  {
    id: 'AND-06',
    gate: 'Play Assets',
    item: 'Play Console 大画面・折りたたみデバイス枠スクリーンショット基準を充足し品質警告バナーが解消されていることを確認',
  },
  {
    id: 'AND-07',
    gate: 'Play Approval',
    item: 'Google Play Console 本番（またはお客様指定の管理公開トラック）審査承認を確認し、変更差分PR一式を納品完了',
  },
] as const

export default async function SampleReportPage(props: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await props.params
  const locale = (lang === 'en' ? 'en' : 'ja') as Locale
  const dict = await getDictionary(locale)

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F8] text-[#0B1220] overflow-x-clip">
      <Header dict={dict} lang={locale} />

      <main className="flex-1 py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Top Breadcrumb & Intro */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs font-semibold text-[#175CD3] uppercase">
                DELIVERABLE TRANSPARENCY · SAMPLE ARTIFACTS
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1220] mt-1 jp-phrase">
                ご契約前（0円）に届く「一次コード診断書」と「14項目ストア適合・検収確認表」の実物見本
              </h1>
              <p className="text-xs sm:text-sm text-[#344054] mt-2 jp-phrase">
                Zoom商談不要・メール＆ドキュメント完結／署名不要の差し入れ型機密保持誓約書PDF＋0円一次コード静的診断 → ストア審査承認後の検収精算まで非同期テキストで完了いただけます。
              </p>
            </div>
            <Link
              href={`/${locale}/app-rescue#diagnosis`}
              className="inline-flex items-center justify-center bg-[#175CD3] hover:bg-[#1849A9] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl whitespace-nowrap shrink-0"
            >
              自社アプリで無料診断を依頼する →
            </Link>
          </div>

          {/* Sample Document Sheet 1: STEP 1 Triage Report */}
          <div className="bg-white rounded-2xl border border-slate-900/[0.10] shadow-device overflow-hidden">
            <div className="bg-[#090D16] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block font-mono text-[11px] font-bold text-[#6EE7B7] bg-[#059669]/25 border border-[#34D399]/40 px-2.5 py-0.5 rounded-full">
                  SAMPLE · STEP 1 TRIAGE REPORT（無料納品物見本）
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold jp-phrase">
                  ソースコード構成・2027年4月両ストア適合性 一次診断書（匿名モデルケース）
                </h2>
              </div>
              <div className="bg-[#059669]/25 border border-[#34D399]/50 rounded-xl px-4 py-2 text-right shrink-0">
                <div className="font-mono text-[10px] text-[#A7F3D0]">総合引き受け判定</div>
                <div className="font-mono text-lg font-extrabold text-[#6EE7B7]">
                  GREEN（定額対象）
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Target Summary Grid */}
              <div className="grid sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08]">
                  <div className="text-[#667085] font-semibold">対象モデルケース</div>
                  <div className="font-extrabold text-[#0B1220] mt-1">
                    クリニック診察券アプリ（両OS）
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08]">
                  <div className="text-[#667085] font-semibold">検出技術スタック</div>
                  <div className="font-mono font-bold text-[#0B1220] mt-1">
                    Swift 5 (UIKit) / Kotlin
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08]">
                  <div className="text-[#667085] font-semibold">検出画面ファイル数</div>
                  <div className="font-mono font-bold text-[#0B1220] mt-1 tnum">
                    iOS 9画面 / Android 8画面
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#059669]/30">
                  <div className="text-[#065F46] font-semibold">確定お見積もり例（税別・後払い）</div>
                  <div className="font-mono text-sm sm:text-base font-extrabold text-[#059669] mt-0.5 tnum">
                    保守セット初期 ¥248,000
                  </div>
                  <div className="font-mono text-[11px] text-[#065F46] tnum">
                    （単発時 ¥398,000 ／ iOS単体は ¥98,000〜）
                  </div>
                </div>
              </div>

              {/* Detected Issues Table */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold text-[#0B1220]">
                  ローカル静的解析CLI（<code className="font-mono">apprescue-triage</code>）による検出事項（計4件）
                </h3>
                <div className="overflow-x-auto border border-slate-900/[0.08] rounded-xl">
                  <table className="w-full text-left border-collapse text-xs min-w-[640px]">
                    <thead>
                      <tr className="bg-slate-100 text-[#344054] border-b border-slate-200">
                        <th className="py-2.5 px-4 font-bold w-[16%]">重要度 / コード</th>
                        <th className="py-2.5 px-4 font-bold w-[26%]">該当ファイル箇所</th>
                        <th className="py-2.5 px-4 font-bold w-[58%]">検出された問題とSTEP 2での改修方針</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70">
                      <tr>
                        <td className="py-3 px-4 font-mono font-bold text-[#DC2626]">
                          BLOCKER · ITMS-90068
                        </td>
                        <td className="py-3 px-4 font-mono text-[#344054]">
                          ios/PatientCard.xcodeproj
                          <br />
                          ios/Podfile
                        </td>
                        <td className="py-3 px-4 text-[#0B1220] leading-relaxed">
                          <code className="font-mono">IPHONEOS_DEPLOYMENT_TARGET = 12.1</code> を検出。現行基準（13.0+）および2027年春基準（15.0+）未達のため、Targetを15.0へ引き上げ依存Pod 4件を更新します。
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-mono font-bold text-amber-700">
                          HIGH · DUO-669PT
                        </td>
                        <td className="py-3 px-4 font-mono text-[#344054]">
                          ios/Info.plist
                          <br />
                          BookingConfirmVC.storyboard
                        </td>
                        <td className="py-3 px-4 text-[#0B1220] leading-relaxed">
                          <code className="font-mono">UIRequiresFullScreen=true</code> かつ固定Y座標レイアウトを2画面で検出。iOS 27 SDK時に縦幅669ptで見切れるため ScrollView＋Safe Area制約へ改修。
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-mono font-bold text-[#DC2626]">
                          BLOCKER · TIER3-LOCK
                        </td>
                        <td className="py-3 px-4 font-mono text-[#344054]">
                          android/app/src/main/AndroidManifest.xml
                        </td>
                        <td className="py-3 px-4 text-[#0B1220] leading-relaxed">
                          6つの Activity に <code className="font-mono">android:screenOrientation=&quot;portrait&quot;</code> を検出。2027年4月 Play Console 更新制限対象のためロックを解除し伸縮レイアウト化。
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-mono font-bold text-[#059669]">
                          PASS · ITMS-90809
                        </td>
                        <td className="py-3 px-4 font-mono text-[#344054]">
                          全 Swift / ObjC ソース走査
                        </td>
                        <td className="py-3 px-4 text-[#0B1220] leading-relaxed">
                          リジェクト対象となる旧 <code className="font-mono">UIWebView</code> の参照は 0 件（すべて <code className="font-mono">WKWebView</code> 移行済）であることを確認。追加割増費用なしで対応可能です。
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Sample Document Sheet 2: STEP 2 14-Point Acceptance Checklist */}
          <div className="bg-white rounded-2xl border border-slate-900/[0.10] shadow-device p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <div className="font-mono text-xs font-bold text-[#059669] uppercase">
                SAMPLE · STEP 2 ACCEPTANCE CHECKLIST（公式シミュレータ＋クラウド実機14項目検収）
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#0B1220] jp-phrase">
                「何が完了したらご請求対象（検収）になるのか」を事前に明文化する14項目ストア適合・検収確認表
              </h2>
              <p className="text-xs sm:text-sm text-[#475467] leading-relaxed jp-phrase">
                口頭での「対応しました」ではなく、Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収（iOS単体ご依頼時は iOS-01〜07）のスクリーンショット証跡と、ストア審査承認ステータスをご確認いただいた後に初めてご請求書を発行いたします（さらに2027年6月30日までの無償再対応保証を付帯）。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-3 text-xs">
              {CHECKLIST_ITEMS.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-xl bg-[#FAFAFC] border border-slate-900/[0.08] flex items-start gap-3"
                >
                  <span className="font-mono text-[11px] font-extrabold text-[#059669] bg-[#ECFDF5] border border-[#059669]/30 px-2 py-0.5 rounded shrink-0">
                    ✓ {c.id}
                  </span>
                  <div className="space-y-0.5">
                    <div className="font-mono text-[11px] font-bold text-[#175CD3]">{c.gate}</div>
                    <p className="text-[#344054] leading-relaxed jp-phrase">
                      {locale === 'en' && 'itemEn' in c ? c.itemEn : c.item}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-900/[0.08]">
              <p className="text-xs text-[#475467] jp-phrase">
                ※Zoom商談不要・メール＆ドキュメント完結：ソースコードご共有前に、当社押印済・貴社署名不要の「差し入れ型機密保持誓約書PDF」を即日発行いたします。
              </p>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href={`/${locale}/app-rescue/guides`}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#0B1220] hover:bg-slate-50"
                >
                  技術復旧ガイド一覧（全10本）
                </Link>
                <Link
                  href={`/${locale}/app-rescue/case-study`}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#0B1220] hover:bg-slate-50"
                >
                  技術移行リファレンスを見る
                </Link>
                <Link
                  href={`/${locale}/app-rescue#diagnosis`}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-xs font-bold text-white"
                >
                  STEP 1 無料一次確認を申し込む →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer dict={dict} lang={locale} />
    </div>
  )
}
