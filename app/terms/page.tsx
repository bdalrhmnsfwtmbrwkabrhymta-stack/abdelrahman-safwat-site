import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'الشروط',
  description: 'شروط استخدام موقع وتطبيقات عبد الرحمن صفوت.',
  alternates: { canonical: '/terms/' },
};

export default function Terms() {
  return (
    <>
      <Header solid />
      <main className="container-x max-w-prose py-16 leading-loose text-[#0a1020]/70">
        <h1 className="mb-6 text-3xl font-bold text-[#0a1020]">شروط الاستخدام</h1>
        <p className="mb-4">آخر تحديث: يناير ٢٠٢٧</p>
        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">استخدام التطبيقات</h2>
        <p>التطبيقات مقدّمة كما هي. أنت مسؤول عن استخدامها بما يتوافق مع القوانين وشروط الخدمة الخاصة بالمواقع التي تتعامل معها.</p>
        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">التحميل</h2>
        <p>ملفات التثبيت موقّعة رسميًا. لا تحمّل التطبيق من أي مصدر آخر.</p>
        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">التغييرات</h2>
        <p>قد تتغيّر هذه الشروط مع تطوّر التطبيقات، وسيظهر التحديث على هذه الصفحة.</p>
      </main>
      <Footer />
    </>
  );
}
