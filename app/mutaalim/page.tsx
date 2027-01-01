import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'متعلم — قريبًا',
  description: 'متعلم: تطبيق دراسة للطالب المصري — مناهج، جامعات، هندسة، ومساعد ذكي. قريبًا على أندرويد.',
  alternates: { canonical: '/mutaalim/' },
};

const features = [
  ['المناهج الدراسية', 'كتب الوزارة والمناهج المدمجة، مرتبة حسب الصف والمادة.'],
  ['الجامعات والتنسيق', 'دليل الجامعات والكليات والحدود، بمساعدة على اختيار الطريق.'],
  ['الهندسة', 'أدوات ومواد للطالب الهندسي في مكان واحد.'],
  ['مساعد ذكي', 'فهيم: مساعد بيفهم المنهج ويساعدك تذاكر بدل ما تدوّر.'],
  ['أدوات دراسية', 'PDF، مسح مستندات، قاموس، حاسبة معدل، ومسطرة وقت للمذاكرة.'],
  ['يعمل بدون إنترنت', 'المناهج المدمجة بتشتغل حتى لو مفيش اتصال.'],
];

export default function Mutaalim() {
  return (
    <>
      <Header solid />
      <main>
        <section className="relative overflow-hidden bg-[#072a5e] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_-20%,#0f8f6f_0%,#0b3f8f_55%,#072a5e_100%)]" />
          <div className="container-x relative grid items-center gap-10 py-16 sm:grid-cols-[1.1fr_.9fr] sm:py-20">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs">
                قريبًا يتم تنزيل تطبيق متعلم
              </p>
              <h1 className="text-5xl font-extrabold sm:text-6xl">متعلم</h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
                رفيق الدراسة للطالب المصري: مناهج، جامعات، هندسة، ومساعد ذكي —
                كل ده في تطبيق واحد، وبجزء منه يشتغل من غير إنترنت.
              </p>
              <p className="mt-6 text-sm text-white/60">
                التطبيق مش متاح للتحميل حاليًا. هيتفتح التحميل هنا أول ما يكون جاهز.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[280px]">
              <div className="grid aspect-[9/16] place-items-center rounded-[1.8rem] border border-white/15 bg-white/5 text-center backdrop-blur">
                <span className="px-6 text-xs leading-relaxed text-white/60">صورة من شاشة متعلم<br />هتتحط هنا</span>
              </div>
            </div>
          </div>
        </section>

        <section className="container-x py-14">
          <h2 className="mb-8 text-2xl font-bold">المميزات</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([t, d]) => (
              <div key={t} className="card p-6">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0a1020]/60">{d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
