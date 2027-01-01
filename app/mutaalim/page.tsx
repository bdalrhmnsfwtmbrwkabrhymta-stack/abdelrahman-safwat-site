import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'متعلم — قريبًا',
  description: 'متعلم: تطبيق دراسة للطالب المصري — مناهج، جامعات، هندسة، ومساعد ذكي. قريبًا على أندرويد.',
  alternates: { canonical: '/mutaalim/' },
};

const features: [string, string, string, string][] = [
  ['المناهج الدراسية', 'Curricula', 'كتب الوزارة والمناهج المدمجة، مرتبة حسب الصف والمادة.', 'Ministry books and bundled curricula, organised by grade and subject.'],
  ['الجامعات والتنسيق', 'Universities and admission', 'دليل الجامعات والكليات والحدود، بمساعدة على اختيار الطريق.', 'A guide to universities, faculties and cut-offs, to help you choose your path.'],
  ['الهندسة', 'Engineering', 'أدوات ومواد للطالب الهندسي في مكان واحد.', 'Tools and material for engineering students, in one place.'],
  ['مساعد ذكي', 'Smart assistant', 'فهيم: مساعد بيفهم المنهج ويساعدك تذاكر بدل ما تدوّر.', 'Faheem: an assistant that understands the curriculum and helps you study instead of searching.'],
  ['أدوات دراسية', 'Study tools', 'PDF، مسح مستندات، قاموس، حاسبة معدل، ومسطرة وقت للمذاكرة.', 'PDF, document scanning, a dictionary, a GPA calculator, and a study timer.'],
  ['يعمل بدون إنترنت', 'Works offline', 'المناهج المدمجة بتشتغل حتى لو مفيش اتصال.', 'The bundled curricula work even without a connection.'],
];

export default function Mutaalim() {
  return (
    <>
      <Header solid />
      <main>
        <section className="relative overflow-hidden bg-[#072a5e] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_-20%,#0f8f6f_0%,#0b3f8f_55%,#072a5e_100%)]" />
          <div className="container-x relative py-16 sm:py-24">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs">
                <span className="ar">قريبًا</span>
                <span className="en">Coming soon</span>
              </p>
              <h1 className="text-5xl font-extrabold sm:text-6xl">
                <span className="ar">متعلم</span>
                <span className="en">Mutaalim</span>
              </h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
                <span className="ar">
                  رفيق الدراسة للطالب المصري: مناهج، جامعات، هندسة، ومساعد ذكي —
                  كل ده في تطبيق واحد، وبجزء منه يشتغل من غير إنترنت.
                </span>
                <span className="en">
                  The study companion for the Egyptian student: curricula, universities,
                  engineering and a smart assistant — all in one app, part of it working
                  without an internet connection.
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="container-x py-14">
          <h2 className="mb-8 text-2xl font-bold">
            <span className="ar">المميزات</span>
            <span className="en">Features</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([tAr, tEn, dAr, dEn]) => (
              <div key={tEn} className="card p-6">
                <h3 className="font-semibold">
                  <span className="ar">{tAr}</span>
                  <span className="en">{tEn}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0a1020]/60">
                  <span className="ar">{dAr}</span>
                  <span className="en">{dEn}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
