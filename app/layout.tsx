import type { Metadata, Viewport } from 'next';
import './globals.css';
import FontFaces from '@/components/FontFaces';



const SITE = 'https://bdalrhmnsfwtmbrwkabrhymta-stack.github.io/abdelrahman-safwat-site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'عبد الرحمن صفوت — مهندس برمجيات وتطبيقات أندرويد',
    template: '%s — عبد الرحمن صفوت',
  },
  description:
    'عبد الرحمن صفوت عطا: مهندس برمجيات يبني تطبيقات أندرويد عربية. صاحب تطبيق رسالة لتحميل الفيديو وتطبيق متعلم للدراسة.',
  keywords: ['عبد الرحمن صفوت', 'عبدالرحمن صفوت', 'Abdulrahman Safwat', 'رسالة', 'متعلم', 'تطبيقات أندرويد'],
  authors: [{ name: 'عبد الرحمن صفوت عطا' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: SITE,
    siteName: 'عبد الرحمن صفوت',
    title: 'عبد الرحمن صفوت — مهندس برمجيات وتطبيقات أندرويد',
    description: 'أبني تطبيقات أندرويد عربية: رسالة للتحميل، ومتعلم للدراسة.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a0f1a',
  width: 'device-width',
  initialScale: 1,
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'عبد الرحمن صفوت عطا',
  alternateName: ['Abdulrahman Safwat', 'Abdulrahman Safwat Atta'],
  jobTitle: 'مهندس برمجيات',
  nationality: 'EG',
  knowsAbout: ['Android', 'Kotlin', 'تطبيقات أندرويد', 'برمجة'],
  url: SITE,
  sameAs: ['https://github.com/bdalrhmnsfwtmbrwkabrhymta-stack', 'https://www.youtube.com/@ElectroTaqani'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-lang="ar">
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <FontFaces />
          {children}
      </body>
    </html>
  );
}
