import Link from 'next/link';
import Lang from './Lang';

const links = [
  ['/', 'الرئيسية', 'Home'],
  ['/rassala/', 'رسالة', 'Rassala'],
  ['/mutaalim/', 'متعلم', 'Mutaalim'],
  ['/#contact', 'تواصل', 'Contact'],
];

export default function Header({ solid = false }: { solid?: boolean }) {
  return (
    <header className={solid ? 'sticky top-0 z-40 border-b border-black/5 bg-white/85 backdrop-blur-md' : 'absolute inset-x-0 top-0 z-40'}>
      <div className={`container-x flex h-20 items-center justify-between ${solid ? 'text-[#0a1020]' : 'text-white'}`}>
        <Link href="/" className="flex items-center gap-2.5 font-bold">
          <span className={`grid h-10 w-10 place-items-center rounded-2xl text-sm ${solid ? 'bg-[#1a6fe3] text-white' : 'bg-white/15 backdrop-blur'}`}>ع</span>
          <span className="text-sm sm:text-base">
            <span className="ar">عبد الرحمن صفوت</span>
            <span className="en">Abdulrahman Safwat</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm sm:flex">
          {links.map(([href, ar, en]) => (
            <Link key={href} href={href} className={`rounded-full px-4 py-2 transition ${solid ? 'text-[#0a1020]/70 hover:bg-black/5 hover:text-[#0a1020]' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}>
              <span className="ar">{ar}</span>
              <span className="en">{en}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Lang />
          <details className="group relative sm:hidden">
            <summary className={`flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border [&::-webkit-details-marker]:hidden ${solid ? 'border-black/15' : 'border-white/30'}`}>
              <span className="sr-only">القائمة</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className={`absolute end-0 top-12 w-48 overflow-hidden rounded-2xl border shadow-2xl ${solid ? 'border-black/10 bg-white' : 'border-white/15 bg-[#0b3f8f]'}`}>
              {links.map(([href, ar, en]) => (
                <Link key={href} href={href} className={`block px-4 py-3 text-sm ${solid ? 'text-[#0a1020]/80 hover:bg-black/5' : 'text-white/85 hover:bg-white/10'}`}>
                  <span className="ar">{ar}</span>
                  <span className="en">{en}</span>
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
