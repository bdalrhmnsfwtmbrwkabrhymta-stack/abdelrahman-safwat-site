import type { Metadata } from 'next'
import SiteBar from '../../../components/SiteBar'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'
const RELEASES = 'https://github.com/bdalrhmnsfwtmbrwkabrhymta-stack/zajil-download-manager/releases'

export const metadata: Metadata = {
  title: 'رسالة — مدير تحميل عربي للأندرويد | عبد الرحمن صفوت',
  description:
    'رسالة: تطبيق أندرويد عربي لتحميل الفيديو والصوت من كل المنصات، بتحميل متعدد الاتصالات ومكتبة منظمة وتشغيل مباشر لكل الصيغ، بدون إعلانات.',
  alternates: { canonical: '/projects/rassala/' },
  openGraph: {
    title: 'رسالة — مدير تحميل عربي للأندرويد',
    description: 'تحميل متعدد الاتصالات، مكتبة منظمة، تشغيل مباشر لكل الصيغ، وبدون إعلانات.',
    images: ['/media/rassala-1.jpg'],
  },
}

const shots = [
  { src: '/media/rassala-1.jpg', alt: 'رسالة — الشاشة الرئيسية' },
  { src: '/media/rassala-2.jpg', alt: 'رسالة — الصيغ المدعومة' },
  { src: '/media/rassala-3.jpg', alt: 'رسالة — مميزات التطبيق' },
  { src: '/media/rassala-4.jpg', alt: 'رسالة — سرعة التحميل' },
]

const features = [
  {
    t: 'تحميل متعدد الاتصالات',
    d: 'الملف يتقسّم لأجزاء وتتحمّل مع بعض، فالمدة تقل بدل ما تفضل واقف تستنى اتصال واحد.',
  },
  {
    t: 'مكتبة منظمة',
    d: 'كل تحميل بيتسجل في مكتبة واحدة، تنظمها وترجع لها وقت ما تحتاج، بدل ما تدوّر في مجلد التنزيلات.',
  },
  {
    t: 'تشغيل مباشر لكل الصيغ',
    d: 'تشغّل الملف بعد ما ينزل من غير ما تفتح تطبيق تاني.',
  },
  {
    t: 'عربي من الأول',
    d: 'واجهة عربية بالكامل من اليمين للشمال، مش ترجمة ملزوقة على تطبيق إنجليزي.',
  },
  {
    t: 'بدون إعلانات',
    d: 'مفيش إعلانات ولا نوافذ منبثقة ولا برامج مرفقة. التطبيق بيعمل اللي اتقال عليه وخلاص.',
  },
  {
    t: 'خصوصية',
    d: 'مفيش حساب تسجّل بيه، ولا تتبع لاستخدامك.',
  },
]

export default function RassalaPage() {
  return (
    <>
      <SiteBar altHref={BP + '/en/projects/rassala/'} />
      <main dir="rtl" className="proj">
      <a className="proj-back" href={BP + '/'}>
        → رجوع للرئيسية
      </a>

      <header className="proj-hero">
        <img className="proj-icon" src={BP + '/media/rassala-icon.png'} alt="أيقونة رسالة" width={96} height={96} />
        <div>
          <p className="proj-kicker">تطبيق أندرويد · متاح الآن</p>
          <h1>رسالة</h1>
          <p className="proj-lede">
            مدير تحميل عربي للأندرويد: تحميل الفيديو والصوت من كل المنصات، بسرعة، وبالجودة اللي تختارها، ومن غير إعلانات.
          </p>
          <div className="proj-actions">
            <a className="btn-coral" href={BP + '/downloads/rassala.apk'} download>
              نزّل رسالة (APK)
            </a>
            <a className="proj-ghost" href={RELEASES} target="_blank" rel="noopener noreferrer">
              كل الإصدارات على GitHub
            </a>
          </div>
          <p className="proj-note">
            آخر إصدار: rassala-test-37 · حجم الـAPK 25.2 ميجابايت · أندرويد. التثبيت من خارج المتجر يحتاج السماح بالتثبيت من مصدر غير معروف.
          </p>
        </div>
      </header>

      <section className="proj-sec">
        <h2>المميزات</h2>
        <div className="proj-grid">
          {features.map((f) => (
            <article className="proj-card" key={f.t}>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="proj-sec">
        <h2>صور من التطبيق</h2>
        <div className="proj-shots">
          {shots.map((s) => (
            <figure key={s.src}>
              <img src={BP + s.src} alt={s.alt} loading="lazy" />
              <figcaption>{s.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="proj-sec">
        <h2>أرقام</h2>
        <ul className="proj-facts">
          <li>
            <strong>9</strong>
            <span>تحميل لإصدارات GitHub المنشورة (rassala-test-8/37)</span>
          </li>
          <li>
            <strong>25.2 م.ب</strong>
            <span>حجم نسخة الإصدار</span>
          </li>
          <li>
            <strong>37</strong>
            <span>بناء آلي متتالٍ حتى آخر إصدار</span>
          </li>
        </ul>
      </section>

      <footer className="proj-foot">
        <p>عندك سؤال أو لقيت مشكلة؟</p>
        <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          كلّمني على واتساب
        </a>
      </footer>
      </main>
    </>
  )
}
