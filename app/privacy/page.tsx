import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية',
  description: 'سياسة الخصوصية لموقع وتطبيقات عبد الرحمن صفوت.',
  alternates: { canonical: '/privacy/' },
};

export default function Privacy() {
  return (
    <>
      <Header solid />
      <main className="container-x max-w-prose py-16 leading-loose text-[#0a1020]/70">
        <h1 className="mb-6 text-3xl font-bold text-[#0a1020]">
          <span className="ar">سياسة الخصوصية</span>
          <span className="en">Privacy policy</span>
        </h1>
        <p className="mb-4">
          <span className="ar">آخر تحديث: يناير ٢٠٢٧</span>
          <span className="en">Last updated: January 2027</span>
        </p>

        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">
          <span className="ar">الموقع</span>
          <span className="en">The website</span>
        </h2>
        <p>
          <span className="ar">هذا الموقع صفحة تعريفية ثابتة. لا يجمع بيانات شخصية، ولا يستخدم أدوات تتبّع أو إعلانات، ولا يطلب منك تسجيل دخول.</span>
          <span className="en">This website is a static information page. It collects no personal data, uses no tracking or advertising tools, and does not ask you to sign in.</span>
        </p>

        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">
          <span className="ar">التطبيقات</span>
          <span className="en">The apps</span>
        </h2>
        <p>
          <span className="ar">تطبيق رسالة يعمل محليًا على جهازك، ولا يرسل سجل التحميلات إلى أي خادم. تطبيق متعلم لم يُنشر بعد.</span>
          <span className="en">The Rassala app runs locally on your device and does not send your download history to any server. The Mutaalim app has not been released yet.</span>
        </p>

        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">
          <span className="ar">التواصل</span>
          <span className="en">Contact</span>
        </h2>
        <p>
          <span className="ar">إذا راسلتني عبر إحدى القنوات المذكورة في الموقع، تُستخدم رسالتك للرد عليك فقط.</span>
          <span className="en">If you message me through one of the channels listed on the website, your message is used only to reply to you.</span>
        </p>
      </main>
      <Footer />
    </>
  );
}
