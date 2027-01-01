import { BASE } from '@/lib/base';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';

export const metadata: Metadata = {
  title: 'رسالة — تحميل الفيديو والصوت',
  description:
    'رسالة: تطبيق أندرويد لتحميل الفيديو والصوت من يوتيوب وتيك توك وانستجرام وفيسبوك وبنترست، بجودة HD وبسرعة عالية، ومن غير إعلانات.',
  alternates: { canonical: '/rassala/' },
  openGraph: { images: [`${BASE}/media/rassala-1-platforms.jpg`] },
};

const app = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'رسالة',
  operatingSystem: 'Android',
  applicationCategory: 'MultimediaApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EGP' },
  description: 'تطبيق أندرويد لتحميل الفيديو والصوت من كل المنصات.',
  image: `${BASE}/media/rassala-1-platforms.jpg`,
};

const shots = [
  { src: `${BASE}/media/rassala-1-platforms.jpg`, alt: 'رسالة — حمّل أي فيديو من كل المنصات', caption: 'حمّل من يوتيوب وتيك توك وانستجرام وفيسبوك وبنترست' },
  { src: `${BASE}/media/rassala-2-features.jpg`, alt: 'مميزات التطبيق', caption: 'سرعة، كل الصيغ، جودة HD، تحميل في الخلفية' },
  { src: `${BASE}/media/rassala-3-formats.jpg`, alt: 'كل الصيغ', caption: 'MP4 · MP3 · AVI · MKV · MOV' },
  { src: `${BASE}/media/rassala-4-more.jpg`, alt: 'أكثر من مجرد تحميل', caption: 'نسخ ومشاركة، إدارة تحميلات، لغات متعددة' },
];

const features = [
  ['تحميل سريع جدًا', 'من الرابط للجهاز في ثواني — مش دقايق.'],
  ['كل الصيغ', 'MP4 · MP3 · AVI · MKV · MOV، بالجودة اللي تختارها.'],
  ['جودة HD وأعلى', 'من 144p لحد أعلى جودة متاحة، والصوت لوحده كمان.'],
  ['تحميل في الخلفية', 'تكمّل شغلك والتطبيق يكمّل تحميل.'],
  ['إدارة تحميلات', 'إيقاف ومواصلة، وكل الملفات في مكان واحد.'],
  ['واجهة سهلة', 'عربي بالكامل، وبسيطة من غير خطوات زيادة.'],
];

export default function Rassala() {
  return (
    <>
      <Header solid />
      <main>
        <section className="relative overflow-hidden bg-[#0b3f8f] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_-20%,#1a6fe3_0%,#0b3f8f_55%,#082a5e_100%)]" />
          <div className="container-x relative grid items-center gap-10 py-16 sm:grid-cols-[1.1fr_.9fr] sm:py-20">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs">
                متاح الآن لأندرويد
              </p>
              <h1 className="text-5xl font-extrabold sm:text-6xl">رسالة</h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
                حمّل أي فيديو من كل المنصات — بسهولة، بسرعة، وبجودة عالية.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`${BASE}/downloads/rassala.apk`} className="pill pill-primary" download>
                  تحميل التطبيق (APK)
                </a>
                <span className="text-xs text-white/70">أندرويد 8 وأحدث · نسخة موقّعة رسميًا</span>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[300px]">
              <div className="relative">
                <div className="absolute -inset-6 rounded-[2.5rem] bg-white/10 blur-2xl" aria-hidden />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}/media/rassala-1-platforms.jpg`}
                  alt="واجهة تطبيق رسالة"
                  className="relative max-h-[420px] w-full rounded-[1.6rem] object-cover object-top shadow-2xl ring-1 ring-white/20"
                  width={1024}
                  height={1536}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="container-x py-16">
          <h2 className="mb-8 text-2xl font-bold">من التطبيق</h2>
          <Gallery shots={shots} />
        </section>

        <section className="container-x pb-16">
          <h2 className="mb-8 text-2xl font-bold">المميزات</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['تحميل سريع جدًا', 'من الرابط للجهاز في ثواني — مش دقايق.'],
              ['كل الصيغ', 'MP4 · MP3 · AVI · MKV · MOV، بالجودة اللي تختارها.'],
              ['جودة HD وأعلى', 'من 144p لحد أعلى جودة متاحة، والصوت لوحده كمان.'],
              ['تحميل في الخلفية', 'تكمّل شغلك والتطبيق يكمّل تحميل.'],
              ['إدارة تحميلات', 'إيقاف ومواصلة، وكل الملفات في مكان واحد.'],
              ['واجهة سهلة', 'عربي بالكامل، وبسيطة من غير خطوات زيادة.'],
            ].map(([t, d]) => (
              <div key={t} className="card-soft p-6">
                <h3 className="font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0a1020]/60">{d}</p>
              </div>
            ))}
          </div>
        </section>


        <section className="container-x pb-16">
          <h2 className="mb-6 text-2xl font-bold">طريقة التحميل</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              'دوس «تحميل التطبيق» فوق.',
              'لو أندرويد سأل عن التثبيت من مصادر غير معروفة، اسمح للمتصفح.',
              'افتح الملف وثبّته، وبعدها افتح رسالة.',
            ].map((t, i) => (
              <li key={t} className="card-soft p-6 text-sm leading-relaxed text-[#0a1020]/70">
                <span className="mb-2 block text-lg font-bold text-[#1a6fe3]">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
    </>
  );
}
