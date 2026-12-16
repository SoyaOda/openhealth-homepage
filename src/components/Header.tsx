import Link from 'next/link'
import Image from 'next/image'
import { type Locale } from '@/lib/i18n'
import { type Dictionary } from '@/types/dictionary'
import LanguageSwitcher from './LanguageSwitcher'

interface HeaderProps {
  dict: Dictionary
  lang: Locale
}

export default function Header({ dict, lang }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/92 backdrop-blur-md border-b border-slate-900/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            href={`/${lang}`}
            className="flex items-center gap-2.5 text-slate-950 font-extrabold text-lg tracking-tight hover:opacity-85 transition-opacity"
          >
            <Image
              src="/assets/openhealth/openhealth-logo-icon.png"
              alt="OpenHealth"
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-lg object-contain border border-slate-900/[0.06]"
            />
            <span>{dict.company.nameShort}</span>
            <span className="hidden sm:inline-block font-mono text-[10px] font-semibold tracking-widest uppercase text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
              INC.
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link
              href={`/${lang}#products`}
              className="hover:text-slate-950 transition-colors"
            >
              {dict.navigation.products}
            </Link>
            <Link
              href={`/${lang}#capabilities`}
              className="hover:text-slate-950 transition-colors"
            >
              {dict.navigation.capabilities}
            </Link>
            <Link
              href={`/${lang}/app-rescue`}
              className="inline-flex items-center gap-1.5 text-slate-900 font-semibold hover:text-[#175CD3] transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              <span>{dict.navigation.appRescue}</span>
              <span className="font-mono text-[10px] font-semibold text-[#175CD3] bg-[#175CD3]/[0.08] border border-[#175CD3]/20 px-1.5 py-0.5 rounded tnum">
                2027.04
              </span>
            </Link>
            <Link
              href={`/${lang}#company`}
              className="hover:text-slate-950 transition-colors"
            >
              {dict.navigation.companyProfile}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLang={lang} />
          <Link
            href={`/${lang}/app-rescue#diagnosis`}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#0B1220] hover:bg-[#175CD3] text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg transition-colors"
          >
            <span>{lang === 'ja' ? '無料アプリ診断' : 'Free App Audit'}</span>
            <span aria-hidden="true" className="font-mono">→</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
