'use client';
import { useEffect, useState } from 'react';

type Card = { n: string; ar: string; en: string; bodyAr: string; bodyEn: string; href: string; img: string };

export default function Carousel({ cards }: { cards: Card[] }) {
  const [i, setI] = useState(0);
  const [rtl, setRtl] = useState(true);
  useEffect(() => { setRtl(document.documentElement.dir !== 'ltr'); }, []);
  const next = () => setI((v) => (v + 1) % cards.length);
  const prev = () => setI((v) => (v - 1 + cards.length) % cards.length);

  return (
    <div>
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${i * 100 * (rtl ? 1 : -1)}%)` }}
        >
          {cards.map((c) => (
            <div key={c.n} className="w-full shrink-0 px-2">
              <div className="card-soft mx-auto grid max-w-3xl items-center gap-6 p-6 sm:grid-cols-[1.4fr_1fr] sm:p-8">
                <div>
                  <span className="text-xs font-bold tracking-widest text-[#1a6fe3]/60">{c.n}</span>
                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                    <span className="ar">{c.ar}</span>
                    <span className="en">{c.en}</span>
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#0a1020]/65">
                    <span className="ar">{c.bodyAr}</span>
                    <span className="en">{c.bodyEn}</span>
                  </p>
                  <a href={c.href} className="pill pill-dark mt-6 text-sm">
                    <span className="ar">اعرف أكتر</span>
                    <span className="en">Learn more</span>
                  </a>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.img}
                  alt=""
                  aria-hidden
                  className="float-slower mx-auto h-40 w-40 shrink-0 object-contain drop-shadow-2xl sm:h-60 sm:w-60"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button onClick={prev} className="pill pill-dark px-6 py-2 text-sm">
          <span className="ar">السابق</span>
          <span className="en">Previous</span>
        </button>
        <button onClick={next} className="pill pill-primary px-6 py-2 text-sm">
          <span className="ar">التالي</span>
          <span className="en">Next</span>
        </button>
      </div>
    </div>
  );
}
