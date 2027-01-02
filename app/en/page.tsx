import Hero3D from '@/components/three/Hero3D'
import OceanOverlay from '@/components/three/OceanOverlay'
import HeroExtras from '@/components/three/HeroExtras'
import CardModel from '@/components/three/CardModel'
import VideoGrid from '@/components/VideoGrid'
import SiteStats from '@/components/SiteStats'
import videosData from '@/data/videos.json'
import LangFix from './LangFix'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Abdelrahman Safwat — Arabic app developer',
  description:
    'Abdelrahman Safwat (التقني عبد الرحمن صفوت) — software engineer building Arabic Android apps and Arabic tech content.',
  alternates: { canonical: '/en/' },
  openGraph: {
    title: 'Abdelrahman Safwat — Arabic app developer',
    description: 'Software engineer building Arabic Android apps and Arabic tech content.',
    url: '/en/',
    locale: 'en_US',
  },
}

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'

const rassalaShots = [
  { src: '/media/rassala-1.jpg', alt: 'Rassala — more than a downloader' },
  { src: '/media/rassala-2.jpg', alt: 'Rassala — every format' },
  { src: '/media/rassala-3.jpg', alt: 'Rassala — app features' },
  { src: '/media/rassala-4.jpg', alt: 'Rassala — fast downloads' },
]

const channels = [
  {
    name: 'إلكترون تقني',
    handle: '@ElectroTaqani',
    img: '/media/electrotaqani-avatar.png',
    href: 'https://www.youtube.com/@ElectroTaqani',
  },
]

const cards = [
  {
    n: '01',
    title: 'Rassala',
    text: 'An Arabic download manager: batch downloads, a tidy library, and instant playback for every format.',
    icon: 'phone',
    img: '/media/rassala-icon.png',
    href: '/en/projects/rassala/',
  },
  {
    n: '02',
    title: 'Mutaalim',
    text: 'A study app for Arab students: summaries, practice tests, and file libraries.',
    icon: 'book',
    img: '/media/mutaalim-icon.png',
    href: '/en/projects/mutaalim/',
  },
  {
    n: '03',
    title: 'Channels',
    text: 'Tech content in Arabic on YouTube and TikTok: simple explainers and hands-on reviews.',
    icon: 'play',
    img: '/media/electrotaqani-avatar.png',
    href: '#content',
  },
]

export default function HomeEn() {
  return (
    <main>
      <LangFix />

      <section id="hero-track" className="hero-track">
        <div className="hero-sticky">
          <div className="hero-canvas">
            <Hero3D />
          </div>
          <OceanOverlay en />
          <HeroExtras />
        </div>
      </section>

      <section id="works" className="underwater">
        <div className="bubbles" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={`bubble b${i % 7}`} />
          ))}
        </div>

        <div className="underwater-head">
          <span className="kicker">My work</span>
          <h2>Three things I build</h2>
        </div>

        <div className="card-row">
          {cards.map((c) => (
            <article key={c.n} className="u-card">
              <span className="u-num">{c.n}</span>
              <div className="u-icon">
                {c.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="u-icon-img" src={BP + c.img} alt="" loading="lazy" />
                ) : (
                  <CardModel kind={c.icon} />
                )}
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a className="u-btn" href={c.href.startsWith('#') ? c.href : BP + c.href}>
                Learn more
              </a>
            </article>
          ))}
        </div>

        <div className="u-pager">
          <button type="button" className="pager-btn" aria-label="Previous">
            Previous
          </button>
          <span className="pager-dots" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
          </span>
          <button type="button" className="pager-btn" aria-label="Next">
            Next
          </button>
        </div>
      </section>

      <section id="about" className="statement">
        <p>
          I build Arabic apps people use every day, and explain <em>technology</em> simply on
          YouTube and TikTok. Everything I make is Arabic, from the first screen to the last{' '}
          <em>error message</em>.
        </p>
        <a className="more-btn" href={BP + '/en/projects/rassala/'}>
          More
        </a>
      </section>

      <section id="rassala" className="panel">
        <div className="panel-head">
          <span className="kicker">Rassala</span>
          <h2>The Arabic download manager</h2>
          <p>Download files and media, manage a library, play instantly, and stay in one app.</p>
          <div className="panel-actions">
            <a className="btn-coral" href={BP + '/downloads/rassala.apk'} download>
              Download the app (APK)
            </a>
            <span className="panel-meta">Android · 24 MB</span>
          </div>
        </div>
        <div className="shots">
          {rassalaShots.map((s) => (
            <figure key={s.src} className="shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={BP + s.src} alt={s.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section id="content" className="panel light">
        <div className="panel-head">
          <span className="kicker">Content</span>
          <h2>Channels</h2>
          <p>My YouTube channel — tech content in Arabic.</p>
        </div>
        <div className="channel-grid">
          {channels.map((c) => (
              <a
                key={c.name}
                className="channel-banner"
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="channel-avatar" src={BP + c.img} alt="" loading="lazy" />
                <div className="channel-info">
                  <h3>{c.name}</h3>
                  <span className="channel-handle">{c.handle}</span>
                  <span className="channel-subs">19K subscribers</span>
                </div>
                <span className="channel-cta">View channel</span>
              </a>
            ))}
        </div>
        <VideoGrid videos={videosData} lang="en" />
      </section>

      <section id="contact" className="contact">
        <h2>Got an idea or a project?</h2>
        <p>WhatsApp is the fastest way to reach me.</p>
        <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          Message me on WhatsApp
        </a>
      </section>

      <footer className="site-footer">
        <p>Designed and built by Abdelrahman Safwat</p>
        <SiteStats />
      </footer>
    </main>
  )
}
