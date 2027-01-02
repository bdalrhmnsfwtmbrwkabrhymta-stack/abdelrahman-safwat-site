const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

type Lang = 'ar' | 'en'

const LINKS: Record<Lang, { label: string; href: string }[]> = {
  ar: [
    { label: 'أعمالي', href: '/#works' },
    { label: 'محتوى', href: '/#content' },
    { label: 'عني', href: '/#about' },
    { label: 'تواصل', href: '/#contact' },
  ],
  en: [
    { label: 'Work', href: '/en/#works' },
    { label: 'Content', href: '/en/#content' },
    { label: 'About', href: '/en/#about' },
    { label: 'Contact', href: '/en/#contact' },
  ],
}

export default function SiteBar({
  lang = 'ar',
  altHref,
  altLabel,
}: {
  lang?: Lang
  altHref?: string
  altLabel?: string
}) {
  const ar = lang === 'ar'
  const home = BP + (ar ? '/' : '/en/')
  const alt = altHref ?? BP + (ar ? '/en/' : '/')
  return (
    <div className="sitebar" dir={ar ? 'rtl' : 'ltr'}>
      <a className="sb-brand" href={home}>
        <span className="sb-dot" aria-hidden="true" />
        {ar ? 'عبد الرحمن صفوت' : 'Abdelrahman Safwat'}
      </a>
      <nav className="sb-links">
        {LINKS[lang].map((l) => (
          <a key={l.href} href={BP + l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="sb-end">
        <a className="sb-lang" href={alt} lang={ar ? 'en' : 'ar'}>
          {altLabel ?? (ar ? 'EN' : 'العربية')}
        </a>
        <a className="sb-home" href={home}>
          {ar ? 'رجوع للرئيسية' : 'Back home'}
        </a>
      </div>
    </div>
  )
}
