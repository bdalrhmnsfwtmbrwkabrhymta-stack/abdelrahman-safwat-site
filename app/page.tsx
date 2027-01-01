import { BASE } from '@/lib/base';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Carousel from '@/components/Carousel';

const cards = [
  {
    n: '01',
    ar: 'رسالة',
    en: 'Rassala',
    bodyAr: 'تطبيق تحميل الفيديو والصوت من كل المنصات — بسرعة، وبجودة تختارها، ومن غير إعلانات.',
    bodyEn: 'A download app for video and audio from every platform — fast, in the quality you pick, with no ads.',
    href: '/rassala/',
    img: `${BASE}/media/obj-phone.webp`,
  },
  {
    n: '02',
    ar: 'متعلم',
    en: 'Mutaalim',
    bodyAr: 'رفيق الدراسة للطالب المصري: مناهج، جامعات، هندسة، ومساعد ذكي بيفهم المنهج.',
    bodyEn: 'The study companion for Egyptian students: curricula, universities, engineering, and a smart assistant.',
    href: '/mutaalim/',
    img: `${BASE}/media/obj-formats.webp`,
  },
  {
    n: '03',
    ar: 'كيف أعمل',
    en: 'How I work',
    bodyAr: 'بساطة أولًا، سرعة حقيقية، وخصوصية بالتصميم — تلات قواعد ثابتة في كل مشروع.',
    bodyEn: 'Simplicity first, real speed, privacy by design — three rules in every project.',
    href: '/#how',
    img: `${BASE}/media/obj-download.webp`,
  },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        {/* خلفية الهيرو: صورة الفنان + تعتيم من جهة النص */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/media/hero.jpg`} alt="" aria-hidden className="h-full w-full object-cover object-[62%_18%] sm:object-center" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,26,60,.96)_0%,rgba(7,32,74,.88)_30%,rgba(7,32,74,.45)_58%,rgba(7,32,74,.05)_85%)] sm:bg-[linear-gradient(90deg,rgba(7,32,74,0)_0%,rgba(9,40,92,.30)_42%,rgba(7,32,74,.82)_72%,rgba(7,32,74,.92)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(to_top,#f5f8ff_0%,#f5f8ff_46%,rgba(245,248,255,.55)_72%,transparent_100%)]" />
          <svg className="absolute inset-x-0 -bottom-px h-20 w-full text-[#f5f8ff]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
            <path fill="currentColor" d="M0 40 C 240 90 480 0 720 24 C 960 48 1200 96 1440 44 L1440 80 L0 80 Z" />
          </svg>
        </div>
        <Header />
        <div className="container-x relative min-h-[76vh] pb-16 pt-24 sm:min-h-[90vh] sm:pb-24 sm:pt-28">
          <div className="ml-auto flex min-h-[62vh] w-full max-w-xl flex-col justify-center text-right text-white drop-shadow-[0_4px_24px_rgba(4,24,58,.55)] sm:min-h-[66vh]">
            <h1 className="break-words text-3xl font-extrabold leading-[1.15] [hyphens:auto] sm:text-6xl sm:leading-[1.06] lg:text-7xl">
              <span className="ar">عبد الرحمن صفوت</span>
              <span className="en">ABDULRAHMAN SAFWAT</span>
            </h1>
            <p className="mt-5 text-lg text-white/90 sm:text-xl">
              <span className="ar">مهندس برمجيات يبني تطبيقات أندرويد عربية تُستخدم كل يوم.</span>
              <span className="en">A software engineer building Arabic Android apps people use every day.</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-start gap-3">
              <Link href="/rassala/" className="pill pill-primary">
                <span className="ar">جرّب رسالة</span><span className="en">Explore Rassala</span>
              </Link>
              <Link href="/mutaalim/" className="pill pill-ghost">
                <span className="ar">متعلم — قريبًا</span><span className="en">Mutaalim — soon</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-10 bg-[#f5f8ff] pb-6 pt-2 sm:-mt-16">
        <Carousel cards={cards} />
      </section>

      <section id="how" className="container-x py-20">
        <h2 className="mx-auto max-w-4xl break-words text-center text-2xl font-bold leading-[1.4] sm:text-5xl sm:leading-[1.35]">
          <span className="ar">
            أبني أدوات <span className="text-[#1a6fe3]">يستخدمها الناس فعلًا</span> — بتركيز على
            <span className="text-[#e0a92b]"> البساطة</span>، والسرعة، والتفاصيل اللي تُحسّ من غير ما تُرى.
          </span>
          <span className="en">
            I build tools <span className="text-[#1a6fe3]">people actually use</span> — focused on
            <span className="text-[#e0a92b]"> simplicity</span>, speed, and details you feel but never see.
          </span>
        </h2>
        <div className="mt-10 text-center">
          <Link href="/rassala/" className="pill pill-dark text-sm">
            <span className="ar">شوف الشغل ←</span><span className="en">See the work →</span>
          </Link>
        </div>
      </section>

      <section className="container-x pb-16">
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ['بساطة أولًا', 'Simplicity first', 'أي شاشة لازم تشرح نفسها من غير شرح.', 'Every screen explains itself, no tutorial needed.'],
            ['سرعة حقيقية', 'Real speed', 'السرعة إحساس المستخدم أول ما يفتح التطبيق.', 'Speed is how the app feels on first open.'],
            ['خصوصية بالتصميم', 'Privacy by design', 'أقل بيانات ممكنة، وأوضح شفافية ممكنة.', 'Minimum data, maximum clarity.'],
          ].map(([ar, en, dar, den]) => (
            <div key={ar} className="card-soft p-6">
              <h3 className="font-bold">
                <span className="ar">{ar}</span><span className="en">{en}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0a1020]/60">
                <span className="ar">{dar}</span><span className="en">{den}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="container-x pb-4">
        <div className="card-soft flex flex-col items-start justify-between gap-5 p-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold">
              <span className="ar">تواصل</span><span className="en">Contact</span>
            </p>
            <p className="mt-1 text-sm text-[#0a1020]/60">
              <span className="ar">عبد الرحمن صفوت عطا — مهندس برمجيات، مصر</span>
              <span className="en">Abdulrahman Safwat Atta — Software engineer, Egypt</span>
            </p>
          </div>
          <div className="flex gap-3">
            <a className="pill pill-dark text-sm" href="https://github.com/bdalrhmnsfwtmbrwkabrhymta-stack" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="pill pill-dark text-sm" href="https://www.youtube.com/@ElectroTaqani" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
