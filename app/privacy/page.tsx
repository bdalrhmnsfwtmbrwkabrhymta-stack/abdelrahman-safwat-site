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
        <h1 className="mb-6 text-3xl font-bold text-[#0a1020]">سياسة الخصوصية</h1>
        <p className="mb-4">آخر تحديث: يناير ٢٠٢٧</p>
        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">الموقع</h2>
        <p>هذا الموقع صفحة تعريفية ثابتة. لا يجمع بيانات شخصية، ولا يستخدم أدوات تتبّع أو إعلانات، ولا يطلب منك تسجيل دخول.</p>
        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">التطبيقات</h2>
        <p>تطبيق رسالة يعمل محليًا على جهازك، ولا يرسل سجل التحميلات إلى أي خادم. تطبيق متعلم لم يُنشر بعد.</p>
        <h2 className="mb-2 mt-8 text-xl font-semibold text-[#0a1020]">التواصل</h2>
        <p>إذا راسلتني عبر إحدى القنوات المذكورة في الموقع، تُستخدم رسالتك للرد عليك فقط.</p>
      </main>
      <Footer />
    </>
  );
}
