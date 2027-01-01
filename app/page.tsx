import HeroCanvas from '@/components/three/HeroCanvas'
import HeroOverlay from '@/components/three/HeroOverlay'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'

const rassalaShots = [
  { src: '/media/rassala-1.jpg', alt: 'رسالة — شاشة التحميل' },
  { src: '/media/rassala-2.jpg', alt: 'رسالة — شاشة المكتبة' },
  { src: '/media/rassala-3.jpg', alt: 'رسالة — شاشة التشغيل' },
  { src: '/media/rassala-4.jpg', alt: 'رسالة — شاشة الإعدادات' },
]

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top">
          <i className="brand-dot" aria-hidden="true" />
          التقني عبد الرحمن صفوت
        </a>
        <nav className="site-nav">
          <a href="#works">أعمالي</a>
          <a href="#content">محتوى</a>
          <a href="#about">عني</a>
          <a href="#contact">تواصل</a>
        </nav>
      </header>

      <section id="hero-track" className="hero-track">
        <div className="hero-sticky">
          <div className="hero-canvas">
            <HeroCanvas />
          </div>
          <HeroOverlay />
        </div>
      </section>

      {/* ---------------- أعمالي ---------------- */}
      <section id="works" className="section">
        <div className="section-head">
          <span className="section-kicker">أعمالي</span>
          <h2>تطبيقات بنيتها من الصفر</h2>
        </div>

        <article className="work-card">
          <div className="work-copy">
            <h3>رسالة</h3>
            <p>
              مدير تحميل عربي: تحميل ملفات ووسائط، إدارة مكتبة، تشغيل مباشر، وتنظيم كامل للملفات
              من غير ما تسيب التطبيق.
            </p>
            <ul className="work-points">
              <li>تحميل متعدد في نفس الوقت</li>
              <li>مكتبة منظمة ببحث وتصنيف</li>
              <li>واجهة عربية بالكامل</li>
            </ul>
            <div className="work-actions">
              <a className="btn btn-primary" href={BP + '/downloads/rassala.apk'} download>
                حمّل التطبيق (APK)
              </a>
              <span className="work-meta">أندرويد · ٢٤ ميجا</span>
            </div>
          </div>
          <div className="work-shots">
            {rassalaShots.map((shot) => (
              <figure key={shot.src} className="shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BP + shot.src} alt={shot.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </article>

        <div className="work-grid">
          <article className="work-card small">
            <h3>متعلم</h3>
            <p>
              تطبيق دراسي للطالب العربي: ملخصات، امتحانات تجريبية، وقارئ ملفات — قيد التطوير.
            </p>
            <span className="badge">قريبًا</span>
          </article>

          <article className="work-card small">
            <h3>القنوات</h3>
            <p>
              محتوى تقني بالعربي على يوتيوب وتيك توك: شرح مبسط لأدوات وبرامج، ومراجعات عملية.
            </p>
            <div className="chips">
              <span className="chip">يوتيوب</span>
              <span className="chip">تيك توك</span>
            </div>
          </article>
        </div>
      </section>

      {/* ---------------- محتوى ---------------- */}
      <section id="content" className="section">
        <div className="section-head">
          <span className="section-kicker">محتوى</span>
          <h2>فيديوهات وشرح تقني</h2>
          <p className="section-note">القسم ده هيتحدث بالفيديوهات الجديدة أول بأول.</p>
        </div>

        <div className="content-grid">
          {[1, 2, 3].map((i) => (
            <div key={i} className="content-slot">
              <div className="content-thumb">
                <span className="play-dot" aria-hidden="true" />
              </div>
              <p className="content-title">فيديو جديد قريبًا</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- عني ---------------- */}
      <section id="about" className="section">
        <div className="section-head">
          <span className="section-kicker">عني</span>
          <h2>عبد الرحمن صفوت</h2>
        </div>
        <div className="about-body">
          <p>
            مهندس برمجيات مصري. أبني تطبيقات أندرويد للسوق العربي، وأشرح التقنية ببساطة على يوتيوب
            وتيك توك. شغلي كله عربي من أول واجهة لآخر رسالة خطأ، لأن المستخدم العربي يستاهل تطبيق
            يتكلم لغته.
          </p>
          <p className="about-sign">من تطوير عبد الرحمن صفوت</p>
        </div>
      </section>

      {/* ---------------- تواصل ---------------- */}
      <section id="contact" className="section contact">
        <div className="section-head">
          <span className="section-kicker">تواصل</span>
          <h2>عندك فكرة أو مشروع؟</h2>
          <p className="section-note">أسرع طريقة للوصول ليّا هي واتساب.</p>
        </div>
        <a className="btn btn-primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          كلّمني على واتساب
        </a>
      </section>

      <footer className="site-footer">
        <p>من تطوير عبد الرحمن صفوت</p>
      </footer>
    </main>
  )
}
