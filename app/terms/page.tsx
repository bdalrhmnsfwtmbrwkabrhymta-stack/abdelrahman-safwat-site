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
        <h1 className="mb-6 text-3xl font-bold text-[#0a1020]">
          <span className="ar">شروط الاستخدام</span>
          <span className="en">Terms of use</span>
        </h1>
        <p className="mb-4">
          <span className="ar">آخر تحديث: يناير ٢٠٢٧</span>
          <span className="en">Last updated: January 2027</span>
        </p>

        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">
          <span className="ar">استخدام التطبيقات</span>
          <span className="en">Using the apps</span>
        </h2>
        <p>
          <span className="ar">التطبيقات مقدّمة كما هي. أنت مسؤول عن استخدامها بما يتوافق مع القوانين وشروط الخدمة الخاصة بالمواقع التي تتعامل معها.</span>
          <span className="en">The apps are provided as they are. You are responsible for using them in line with the law and with the terms of service of the websites you deal with.</span>
        </p>

        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">
          <span className="ar">التحميل</span>
          <span className="en">Downloads</span>
        </h2>
        <p>
          <span className="ar">ملفات التثبيت موقّعة رسميًا. لا تحمّل التطبيق من أي مصدر آخر.</span>
          <span className="en">The installation files are officially signed. Do not download the app from any other source.</span>
        </p>

        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">
          <span className="ar">التغييرات</span>
          <span className="en">Changes</span>
        </h2>
        <p>
          <span className="ar">قد تتغيّر هذه الشروط مع تطوّر التطبيقات، وسيظهر التحديث على هذه الصفحة.</span>
          <span className="en">These terms may change as the apps develop, and the update will appear on this page.</span>
        </p>
      </main>
      <Footer />
    </>
  );
}
