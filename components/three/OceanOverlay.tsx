'use client'

export default function OceanOverlay() {
  return (
    <div className="ocean-overlay">
      <nav className="ocean-nav">
        <a href="#works">أعمالي</a>
        <a href="#content">محتوى</a>
        <a href="#about">عني</a>
        <a href="#contact">تواصل</a>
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
