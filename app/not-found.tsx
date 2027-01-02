import type { Metadata } from 'next'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const metadata: Metadata = {
  title: 'الصفحة مش موجودة | عبد الرحمن صفوت',
  description: 'الرابط اللي فتحته مش موجود على الموقع.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main
      dir="rtl"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        padding: '48px 22px',
        textAlign: 'center',
        background: 'linear-gradient(160deg, #0a1f4d 0%, #14336b 55%, #1b3f7d 100%)',
        color: '#fff',
      }}
    >
      <p style={{ margin: 0, fontSize: 14, letterSpacing: '0.08em', color: '#f4c574' }}>404</p>
      <h1 style={{ margin: 0, fontSize: 'clamp(26px, 6vw, 44px)', lineHeight: 1.25 }}>الصفحة دي مش موجودة</h1>
      <p style={{ margin: 0, maxWidth: '52ch', fontSize: 16, lineHeight: 1.9, color: 'rgba(255,255,255,0.82)' }}>
        يمكن الرابط قديم أو فيه غلطة إملائية. تقدر ترجع للرئيسية وتلاقي كل المشاريع من هناك.
      </p>
      <a
        href={BP + '/'}
        style={{
          marginTop: 8,
          padding: '12px 26px',
          borderRadius: 999,
          background: '#f2564f',
          color: '#fff',
          fontWeight: 700,
          textDecoration: 'none',
        }}
      >
        رجوع للرئيسية
      </a>
    </main>
  )
}
