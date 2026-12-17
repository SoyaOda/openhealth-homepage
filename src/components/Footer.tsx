import Link from 'next/link'
import Image from 'next/image'
import { type Locale } from '@/lib/i18n'
import { type Dictionary } from '@/types/dictionary'

interface FooterProps {
  dict: Dictionary
  lang: Locale
}

export default function Footer({ dict, lang }: FooterProps) {
  return (
    <footer className="bg-[#090D16] text-slate-300 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/assets/openhealth/openhealth-logo-icon.png"
                alt="OpenHealth"
                width={34}
                height={34}
                className="h-8.5 w-8.5 rounded-lg bg-white p-0.5 object-contain"
              />
              <span className="text-lg font-extrabold text-white tracking-tight">
                {dict.company.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md jp-phrase">
              {lang === 'ja'
                ? '医学研究の緻密さとAIネイティブなソフトウェア工学で、自社モバイルプロダクト開発および法人向けアプリの最新OS適応・定額保守を提供します。'
                : 'Combining clinical-grade rigor with AI-native software engineering to ship consumer mobile products and enterprise app maintenance.'}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              {dict.company.address}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {lang === 'ja' ? '事業・プロダクト' : 'Solutions & Products'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${lang}/app-rescue`}
                  className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <span>
                    {lang === 'ja'
                      ? 'AppRescue 2027（法人アプリ改修・保守引き継ぎ）'
                      : 'AppRescue 2027 (Enterprise App Rescue)'}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}#products`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {lang === 'ja'
                    ? '自社開発アプリ実績（Plates / ねんねびより）'
                    : 'In-House iOS Apps (Plates / Nennebiyori)'}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}#company`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {dict.navigation.companyProfile}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/privacy-policy`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {dict.navigation.privacyPolicy}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {lang === 'ja' ? '法人お問い合わせ窓口' : 'Corporate Contact'}
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${dict.privacyPolicy.email}`}
                className="block font-mono text-white hover:text-[#60A5FA] transition-colors"
              >
                {dict.privacyPolicy.email}
              </a>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'ja'
                  ? '平日 9:00–19:00（メール・診断フォームは24時間受付／原則翌営業日以内に回答）'
                  : 'Mon–Fri 9:00–19:00 JST (24/7 form & email intake; response within 1 business day)'}
              </p>
              <Link
                href={`/${lang}/app-rescue#diagnosis`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7] hover:underline pt-1"
              >
                <span>
                  {lang === 'ja'
                    ? '次回更新リスクの無料診断を申し込む →'
                    : 'Request a free audit for your next update →'}
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-mono tnum">{dict.footer.copyright}</p>
          <p className="font-mono">Osaka, Japan · OpenHealth Engineering</p>
        </div>
      </div>
    </footer>
  )
}
