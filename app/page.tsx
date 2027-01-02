import Hero3D from '@/components/three/Hero3D'
import OceanOverlay from '@/components/three/OceanOverlay'
import HeroExtras from '@/components/three/HeroExtras'
import CardModel from '@/components/three/CardModel'
import VideoGrid from '@/components/VideoGrid'
import SiteStats from '@/components/SiteStats'
import videosData from '@/data/videos.json'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'

const rassalaShots = [
  { src: '/media/rassala-1.jpg', alt: 'رسالة — أكثر من مجرد تحميل' },
  { src: '/media/rassala-2.jpg', alt: 'رسالة — كل الصيغ' },
  { src: '/media/rassala-3.jpg', alt: 'رسالة — مميزات التطبيق' },
  { src: '/media/rassala-4.jpg', alt: 'رسالة — التحميل بسرعة' },
]

const channels = [
  {
    name: 'إلكترون تقني',
    handle: '@ElectroTaqani',
    img: '/media/electrotaqani-avatar.png',
    href: 'https://www.youtube.com/@ElectroTaqani',
  },
]

const cards = [
  {
    n: '01',
    title: 'رسالة',
    text: 'مدير تحميل عربي: تحميل متعدد، ومكتبة منظمة، وتشغيل مباشر لكل الصيغ.',
    icon: 'phone',
    img: '/media/rassala-icon.png',
    href: '/projects/rassala/',
  },
  {
    n: '02',
    title: 'متعلم',
    text: 'تطبيق دراسي للطالب العربي: ملخصات، امتحانات تجريبية، وقارئ ملفات.',
    icon: 'book',
    img: '/media/mutaalim-icon.png',
    href: '/projects/mutaalim/',
  },
  {
    n: '03',
    title: 'القنوات',
    text: 'محتوى تقني بالعربي على يوتيوب وتيك توك: شرح مبسط ومراجعات عملية.',
    icon: 'play',
    img: '/media/electrotaqani-avatar.png',
    href: '#content',
  },
]

function Icon({ name }: { name: string }) {
  if (name === 'phone') {
    return (
      <svg viewBox="0 0 48 48" width="72" height="72" aria-hidden="true">
        <rect x="13" y="6" width="22" height="36" rx="5" fill="none" stroke="#fff" strokeWidth="2.4" />
        <rect x="17" y="12" width="14" height="20" rx="2" fill="rgba(255,255,255,0.18)" />
        <circle cx="24" cy="37" r="2" fill="#f2564f" />
      </svg>
    )
  }
  if (name === 'book') {
    return (
      <svg viewBox="0 0 48 48" width="72" height="72" aria-hidden="true">
        <path d="M8 12h13a3 3 0 0 1 3 3v22a3 3 0 0 0-3-3H8z" fill="none" stroke="#fff" strokeWidth="2.4" />
        <path d="M40 12H27a3 3 0 0 0-3 3v22a3 3 0 0 1 3-3h13z" fill="none" stroke="#fff" strokeWidth="2.4" />
        <path d="M12 18h8M12 23h8M28 18h8M28 23h8" stroke="#f2564f" strokeWidth="2" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 48 48" width="72" height="72" aria-hidden="true">
      <circle cx="24" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="2.4" />
      <path d="M20 16l12 8-12 8z" fill="#f2564f" />
    </svg>
  )
}

export default function Home() {
  return (
    <main>
      <section id="hero-track" className="hero-track">
      <h1 className="sr-only" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>التقني عبد الرحمن صفوت</h1>
        <div className="hero-sticky">
          <div className="hero-canvas">
            <Hero3D />
          </div>
          <OceanOverlay />
          <HeroExtras />
        </div>
      </section>

      {/* ---------------- الكروت تحت الميه ---------------- */}
      <section id="works" className="underwater">
        <div className="bubbles" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={`bubble b${i % 7}`} />
          ))}
        </div>

        <div className="underwater-head">
          <span className="kicker">أعمالي</span>
          <h2>ثلاثة أشياء بصنعها</h2>
        </div>

        <div className="card-row">
          {cards.map((c) => (
            <article key={c.n} className="u-card">
              <span className="u-num">{c.n}</span>
              <div className="u-icon">
                {c.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="u-icon-img" src={BP + c.img} alt="" loading="lazy" />
                ) : (
                  <CardModel kind={c.icon} />
                )}
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a className="u-btn" href={c.href.startsWith('#') ? c.href : BP + c.href}>
                اعرف أكتر
              </a>
            </article>
          ))}
        </div>

        <div className="u-pager">
          <button type="button" className="pager-btn" aria-label="السابق">
            السابق
          </button>
          <span className="pager-dots" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
          </span>
          <button type="button" className="pager-btn" aria-label="التالي">
            التالي
          </button>
        </div>
      </section>

      {/* ---------------- البيان ---------------- */}
      <section id="about" className="statement">
        <p>
          أبني تطبيقات عربية يستخدمها الناس كل يوم، وأشرح <em>التقنية</em> ببساطة على يوتيوب
          وتيك توك. شغلي كله عربي من أول واجهة لآخر <em>رسالة خطأ</em>.
        </p>
        <a className="more-btn" href="#rassala">
          المزيد
        </a>
      </section>

      {/* ---------------- رسالة ---------------- */}
      <section id="rassala" className="panel">
        <div className="panel-head">
          <span className="kicker">رسالة</span>
          <h2>مدير التحميل العربي</h2>
          <p>تحميل ملفات ووسائط، إدارة مكتبة، تشغيل مباشر، وتنظيم كامل من غير ما تسيب التطبيق.</p>
          <div className="panel-actions">
            <a className="btn-coral" href={BP + '/downloads/rassala.apk'} download>
              حمّل التطبيق (APK)
            </a>
            <span className="panel-meta">أندرويد · ٢٤ ميجا</span>
          </div>
        </div>
        <div className="shots">
          {rassalaShots.map((s) => (
            <figure key={s.src} className="shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={BP + s.src} alt={s.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      {/* ---------------- محتوى ---------------- */}
      <section id="content" className="panel light">
        <div className="panel-head">
          <span className="kicker">محتوى</span>
          <h2>فيديوهات وشرح تقني</h2>
          <p>قناتي على يوتيوب — محتوى تقني بالعربي.</p>
        </div>
        <div className="channel-grid">
          {channels.map((c) => (
              <a
                key={c.name}
                className="channel-banner"
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="channel-avatar" src={BP + c.img} alt="" loading="lazy" />
                <div className="channel-info">
                  <h3>{c.name}</h3>
                  <span className="channel-handle">{c.handle}</span>
                  <span className="channel-subs">١٩ ألف مشترك</span>
                </div>
                <span className="channel-cta">شوف القناة</span>
              </a>
            ))}
        </div>
        <VideoGrid videos={videosData} />
      </section>

      {/* ---------------- تواصل ---------------- */}
      <section id="contact" className="contact">
        <h2>عندك فكرة أو مشروع؟</h2>
        <p>أسرع طريقة للوصول ليّا هي واتساب.</p>
        <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          كلّمني على واتساب
        </a>
      </section>

      <footer className="site-footer">
        <p>تصميم وتطوير: عبد الرحمن صفوت</p>
        <SiteStats />
      </footer>
    </main>
  )
}
