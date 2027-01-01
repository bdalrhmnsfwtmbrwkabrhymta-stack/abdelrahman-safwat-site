import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#0a1020] py-12 text-sm text-white/60">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p>
          © {new Date().getFullYear()} <span className="ar">عبد الرحمن صفوت عطا</span>
          <span className="en">Abdulrahman Safwat Atta</span>
        </p>
        <div className="flex items-center gap-5">
          <Link href="/privacy/" className="hover:text-white">
            <span className="ar">الخصوصية</span><span className="en">Privacy</span>
          </Link>
          <Link href="/terms/" className="hover:text-white">
            <span className="ar">الشروط</span><span className="en">Terms</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
