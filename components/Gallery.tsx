'use client';
import { useState } from 'react';

type Shot = { src: string; alt: string; caption: string };

export default function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<Shot | null>(null);
  const [first, ...rest] = shots;

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* البطاقة الرئيسية: البوستر + الوصف */}
        <button
          onClick={() => setOpen(first)}
          className="group relative overflow-hidden rounded-3xl border border-[#0a1020]/5 bg-[linear-gradient(160deg,#eaf2ff,#dbe9ff)] p-6 text-right"
          aria-label={`تكبير: ${first.caption}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={first.src} alt={first.alt} className="mx-auto aspect-[3/4] w-full max-w-[320px] rounded-2xl object-cover object-top shadow-xl transition duration-300 group-hover:scale-[1.01]" />
          <p className="mt-4 text-sm font-medium text-[#0a1020]/70">{first.caption}</p>
        </button>

        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((s) => (
            <button
              key={s.src}
              onClick={() => setOpen(s)}
              className="group relative overflow-hidden rounded-3xl border border-[#0a1020]/5 bg-white text-right"
              aria-label={`تكبير: ${s.caption}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} className="h-40 w-full object-cover transition duration-300 group-hover:scale-[1.03] sm:h-48" loading="lazy" />
              <p className="p-4 text-xs leading-relaxed text-[#0a1020]/65">{s.caption}</p>
            </button>
          ))}
        </div>
      </div>

      {open ? (
        <div role="dialog" aria-modal="true" onClick={() => setOpen(null)} className="fixed inset-0 z-50 grid place-items-center bg-[#06172f]/85 p-4 backdrop-blur-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open.src} alt={open.alt} className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl" />
          <button onClick={() => setOpen(null)} className="absolute end-4 top-4 rounded-full bg-white/15 px-4 py-2 text-sm text-white" aria-label="إغلاق">
            إغلاق ✕
          </button>
        </div>
      ) : null}
    </>
  );
}
