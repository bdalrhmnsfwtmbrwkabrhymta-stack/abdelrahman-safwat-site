import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const alexandria = localFont({
  src: [
    { path: '../public/fonts/alexandria-arabic.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/alexandria-latin.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-alexandria',
  display: 'swap',
})

export const metadata: Metadata = {
  themeColor: '#ffffff',
  title: 'التقني عبد الرحمن صفوت',
  description:
    'مهندس برمجيات. أعمل على تطبيقات أندرويد للسوق العربي، وأنتج محتوى تقني على يوتيوب وتيك توك.',
}


const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'عبد الرحمن صفوت',
  alternateName: ['Abdelrahman Safwat', 'عبدالرحمن صفوت عطا'],
  url: 'https://bdalrhmnsfwtmbrwkabrhymta-stack.github.io/abdelrahman-safwat-site/',
  jobTitle: 'مهندس برمجيات',
  description:
    'مهندس برمجيات يبني تطبيقات أندرويد عربية وينتج محتوى تقني بالعربي على يوتيوب وتيك توك.',
  knowsAbout: ['تطوير تطبيقات أندرويد', 'محتوى تقني عربي', 'تطبيقات دراسية'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={alexandria.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        {children}
      </body>
    </html>
  )
}
