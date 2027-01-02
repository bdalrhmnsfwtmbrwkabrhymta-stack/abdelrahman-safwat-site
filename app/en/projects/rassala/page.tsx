import type { Metadata } from 'next'
import SiteBar from '../../../../components/SiteBar'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'
const RELEASES = 'https://github.com/bdalrhmnsfwtmbrwkabrhymta-stack/zajil-download-manager/releases'

export const metadata: Metadata = {
  title: 'Rassala — an Arabic Android download manager | Abdelrahman Safwat',
  description:
    'Rassala: an Arabic Android app that downloads video and audio from any platform, with multi-connection downloads, an organized library and instant playback. No ads.',
  alternates: {
    canonical: '/en/projects/rassala/',
    languages: { ar: '/projects/rassala/', en: '/en/projects/rassala/' },
  },
  openGraph: {
    title: 'Rassala — an Arabic Android download manager',
    description: 'Multi-connection downloads, an organized library, instant playback for every format, and no ads.',
    images: ['/media/rassala-1.jpg'],
  },
}

const shots = [
  { src: '/media/rassala-1.jpg', alt: 'Rassala — home screen' },
  { src: '/media/rassala-2.jpg', alt: 'Rassala — supported formats' },
  { src: '/media/rassala-3.jpg', alt: 'Rassala — app features' },
  { src: '/media/rassala-4.jpg', alt: 'Rassala — download speed' },
]

const features = [
  {
    t: 'Multi-connection downloads',
    d: 'The file is split into parts that download at the same time, so you are not stuck waiting on one connection.',
  },
  {
    t: 'An organized library',
    d: 'Every download lands in one library you can sort and come back to, instead of digging through the downloads folder.',
  },
  {
    t: 'Instant playback, every format',
    d: 'Play the file the moment it finishes, without opening another app.',
  },
  {
    t: 'Arabic first',
    d: 'A fully Arabic interface, right to left, not a translation bolted onto an English app.',
  },
  {
    t: 'No ads',
    d: 'No ads, no pop-ups, no bundled software. The app does what it says and nothing else.',
  },
  {
    t: 'Privacy',
    d: 'No account to sign up for, and no tracking of how you use it.',
  },
]

export default function RassalaEnPage() {
  return (
    <>
      <SiteBar lang="en" altHref={BP + '/projects/rassala/'} />
      <main dir="ltr" className="proj">
        <a className="proj-back" href={BP + '/en/'}>
          ← Back to home
        </a>

        <header className="proj-hero">
          <img className="proj-icon" src={BP + '/media/rassala-icon.png'} alt="Rassala icon" width={96} height={96} />
          <div>
            <p className="proj-kicker">Android app · available now</p>
            <h1>Rassala</h1>
            <p className="proj-lede">
              An Arabic download manager for Android: video and audio from any platform, fast, in the quality you
              pick, with no ads.
            </p>
            <div className="proj-actions">
              <a className="btn-coral" href={BP + '/downloads/rassala.apk'} download>
                Download Rassala (APK)
              </a>
              <a className="proj-ghost" href={RELEASES} target="_blank" rel="noopener noreferrer">
                All releases on GitHub
              </a>
            </div>
            <p className="proj-note">
              Latest build: rassala-test-37 · APK size 25.2 MB · Android. Sideloading needs “install from unknown
              sources” enabled.
            </p>
          </div>
        </header>

        <section className="proj-sec">
          <h2>What it does</h2>
          <div className="proj-grid">
            {features.map((f) => (
              <article className="proj-card" key={f.t}>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="proj-sec">
          <h2>Screenshots</h2>
          <div className="proj-shots">
            {shots.map((s) => (
              <figure key={s.src}>
                <img src={BP + s.src} alt={s.alt} loading="lazy" />
                <figcaption>{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="proj-sec">
          <h2>By the numbers</h2>
          <ul className="proj-facts">
            <li>
              <strong>9</strong>
              <span>Downloads across the published GitHub releases (rassala-test-8/37)</span>
            </li>
            <li>
              <strong>25.2 MB</strong>
              <span>Release build size</span>
            </li>
            <li>
              <strong>37</strong>
              <span>Consecutive automated builds up to the latest release</span>
            </li>
          </ul>
        </section>

        <footer className="proj-foot">
          <p>A question, or found a bug?</p>
          <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            Message me on WhatsApp
          </a>
        </footer>
      </main>
    </>
  )
}
