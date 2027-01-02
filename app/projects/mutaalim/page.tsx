import type { Metadata } from 'next'
import SiteBar from '../../../components/SiteBar'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'

export const metadata: Metadata = {
  title: 'مُتعلِّم — قريبًا | عبد الرحمن صفوت',
  description:
    'مُتعلِّم: تطبيق أندرويد عربي لطلبة الثانوية في مصر — أدوات مذاكرة، دفعات للشات والملفات والامتحانات، ألعاب تعليمية، ومساعد «فهيم». قريبًا.',
  alternates: { canonical: '/projects/mutaalim/' },
  openGraph: {
    title: 'مُتعلِّم — قريبًا',
    description: 'أدوات مذاكرة، دفعات، ألعاب تعليمية، ومساعد «فهيم» — لطلبة الثانوية في مصر.',
    images: ['/media/mutaalim-icon.png'],
  },
}

const features = [
  {
    t: 'أدوات مذاكرة',
    d: 'تنظيم المنهج ومتابعة اللي خلص واللي فاضل، بدل ما تفتح خمس تطبيقات وتضيع نص الوقت في التنقل بينهم.',
  },
  {
    t: 'دفعات',
    d: 'مجموعات للشات والملفات والامتحانات: الفصل أو المجموعة بيتكلموا ويتبادلوا الملفات وياخدوا امتحان في مكان واحد.',
  },
  {
    t: 'ألعاب تعليمية',
    d: 'مراجعة على شكل لعبة، عشان المعلومة تثبت بدل ما تتقرأ وتتنسى.',
  },
  {
    t: 'تحميل المحاضرات والفيديوهات',
    d: 'تنزّل المحاضرة وتتفرج عليها بعدين من غير نت.',
  },
  {
    t: 'مساعد «فهيم»',
    d: 'مساعد ذكي جوه التطبيق بيرد على أسئلة المنهج ويشرح اللي واقف معاك.',
  },
  {
    t: 'عربي من اليمين للشمال',
    d: 'مبني عربي من أول سطر، مش واجهة إنجليزية متترجمة.',
  },
]

export default function MutaalimPage() {
  return (
    <>
      <SiteBar altHref={BP + '/en/projects/mutaalim/'} />
      <main dir="rtl" className="proj">
      <a className="proj-back" href={BP + '/'}>
        → رجوع للرئيسية
      </a>

      <header className="proj-hero">
        <img className="proj-icon" src={BP + '/media/mutaalim-icon.png'} alt="أيقونة متعلم" width={96} height={96} />
        <div>
          <p className="proj-kicker soon">قريبًا</p>
          <h1>مُتعلِّم</h1>
          <p className="proj-lede">
            تطبيق أندرويد عربي لطلبة الثانوية في مصر: أدوات مذاكرة، دفعات للشات والملفات والامتحانات، ألعاب تعليمية،
            ومساعد «فهيم».
          </p>
          <div className="proj-actions">
            <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              عايز تعرف أول ما ينزل
            </a>
          </div>
          <p className="proj-note">
            التطبيق لسه تحت التطوير ومش منشور على المتجر. مش هحط هنا صور ولا أرقام قبل ما تبقى حقيقية — أول ما يطلع
            إصدار، الصفحة دي هتتغير بالصور والتفاصيل الفعلية.
          </p>
        </div>
      </header>

      <section className="proj-sec">
        <h2>اللي بيشتغل عليه</h2>
        <div className="proj-grid">
          {features.map((f) => (
            <article className="proj-card" key={f.t}>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="proj-foot">
        <p>تحب تجرّبه قبل النشر وتقول رأيك؟</p>
        <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          كلّمني على واتساب
        </a>
      </footer>
      </main>
    </>
  )
}
