import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import PwaInstall from '@/components/PwaInstall'
import Reveal from '@/components/Reveal'
import Script from 'next/script'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const alexandria = localFont({
  src: [
    { path: '../public/fonts/alexandria-arabic.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/alexandria-latin.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-alexandria',
  display: 'swap',
})

const SITE = 'https://bdalrhmnsfwtmbrwkabrhymta-stack.github.io/abdelrahman-safwat-site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  themeColor: '#1a1512',
  title: {
    default: 'التقني عبد الرحمن صفوت — موقع عبد الرحمن صفوت | Abdelrahman Safwat',
    template: '%s | التقني عبد الرحمن صفوت',
  },
  description:
    'موقع عبد الرحمن صفوت — التقني عبد الرحمن صفوت: مهندس برمجيات يبني تطبيقات أندرويد عربية وينتج محتوى تقني بالعربي.',
  keywords: [
    'عبد الرحمن صفوت',
    'التقني عبد الرحمن صفوت',
    'Abdelrahman Safwat',
    'رسالة',
    'متعلم',
    'تطبيقات أندرويد عربية',
  ],
  alternates: { canonical: '/' },
  manifest: `${BP}/manifest.webmanifest`,
  icons: {
    icon: `${BP}/icons/icon-192.png`,
    apple: `${BP}/icons/apple-touch-icon.png`,
  },
  openGraph: {
    type: 'website',
    siteName: 'عبد الرحمن صفوت',
    title: 'التقني عبد الرحمن صفوت — موقع عبد الرحمن صفوت',
    description:
      'مهندس برمجيات يبني تطبيقات أندرويد عربية وينتج محتوى تقني بالعربي.',
    url: '/',
    locale: 'ar_EG',
    images: [{ url: `${SITE}/og-image.jpg`, width: 1024, height: 1024, alt: 'التقني عبد الرحمن صفوت — عبد الرحمن صفوت' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [`${SITE}/og-image.jpg`],
  },
}


const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'التقني عبد الرحمن صفوت',
  alternateName: ['عبد الرحمن صفوت', 'تقني عبد الرحمن صفوت', 'موقع عبد الرحمن صفوت', 'إلكترون تقني', 'Electro Taqani', 'Abdelrahman Safwat'],
  url: 'https://bdalrhmnsfwtmbrwkabrhymta-stack.github.io/abdelrahman-safwat-site/',
  jobTitle: 'مهندس برمجيات',
  description:
    'مهندس برمجيات يبني تطبيقات أندرويد عربية وينتج محتوى تقني بالعربي على يوتيوب وتيك توك.',
  knowsAbout: ['تطوير تطبيقات أندرويد', 'محتوى تقني عربي', 'تطبيقات دراسية'],
  sameAs: ['https://www.youtube.com/@ElectroTaqani'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={alexandria.variable}>
      <body>
        <PwaInstall />
        <Reveal />
        <Script
          async
          data-goatcounter="https://abdelrahman-safwat.goatcounter.com/count"
          src="https://gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        {children}
      </body>
    </html>
  )
}
