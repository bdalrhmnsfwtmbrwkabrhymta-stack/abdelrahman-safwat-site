'use client'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export default function OceanOverlay({ en = false }: { en?: boolean }) {
  if (en) {
    return (
      <div className="ocean-overlay">
        <nav className="ocean-nav">
          <a href="#works">Work</a>
          <a href="#content">Content</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href={BP + '/'} lang="ar">
            العربية
          </a>
        </nav>

        <div className="ocean-center">
          <h1>Abdelrahman Safwat</h1>
          <p>Software engineer · Arabic apps · Tech content</p>
          <a className="ocean-cta" href="#works">
            See my work
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="ocean-overlay">
      <nav className="ocean-nav">
        <a href="#works">أعمالي</a>
        <a href="#content">محتوى</a>
        <a href="#about">عني</a>
        <a href="#contact">تواصل</a>
        <a href={BP + '/en'} lang="en">
          EN
        </a>
      </nav>

      <div className="ocean-center">
        <h1>عبد الرحمن صفوت</h1>
        <p>مهندس برمجيات · تطبيقات عربية · محتوى تقني</p>
        <a className="ocean-cta" href="#works">
          شوف أعمالي
        </a>
      </div>
    </div>
  )
}
