import type { Metadata } from 'next'
import SiteBar from '../../../../components/SiteBar'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const WHATSAPP = 'https://wa.me/201007730570'

export const metadata: Metadata = {
  title: 'Mutaalim — coming soon | Abdelrahman Safwat',
  description:
    'Mutaalim: an Arabic Android app for secondary-school students in Egypt — study tools, groups for chat, files and exams, learning games, and the Faheem assistant. Coming soon.',
  alternates: {
    canonical: '/en/projects/mutaalim/',
    languages: { ar: '/projects/mutaalim/', en: '/en/projects/mutaalim/' },
  },
  openGraph: {
    title: 'Mutaalim — coming soon',
    description: 'Study tools, groups, learning games and the Faheem assistant — for secondary-school students in Egypt.',
    images: ['/media/mutaalim-icon.png'],
  },
}

const features = [
  {
    t: 'Study tools',
    d: 'Organize the syllabus and follow what is done and what is left, instead of opening five apps and losing half your time switching between them.',
  },
  {
    t: 'Groups',
    d: 'Groups for chat, files and exams: a class or a study group talks, swaps files and sits an exam in one place.',
  },
  {
    t: 'Learning games',
    d: 'Review as a game, so the material sticks instead of being read once and forgotten.',
  },
  {
    t: 'Lecture and video downloads',
    d: 'Download the lecture and watch it later without a connection.',
  },
  {
    t: 'The Faheem assistant',
    d: 'An assistant inside the app that answers syllabus questions and explains whatever is tripping you up.',
  },
  {
    t: 'Arabic, right to left',
    d: 'Built in Arabic from the first line, not an English interface translated.',
  },
]

export default function MutaalimEnPage() {
  return (
    <>
      <SiteBar lang="en" altHref={BP + '/projects/mutaalim/'} />
      <main dir="ltr" className="proj">
        <a className="proj-back" href={BP + '/en/'}>
          ← Back to home
        </a>

        <header className="proj-hero">
          <img className="proj-icon" src={BP + '/media/mutaalim-icon.png'} alt="Mutaalim icon" width={96} height={96} />
          <div>
            <p className="proj-kicker soon">Coming soon</p>
            <h1>Mutaalim</h1>
            <p className="proj-lede">
              An Arabic Android app for secondary-school students in Egypt: study tools, groups for chat, files and
              exams, learning games, and the Faheem assistant.
            </p>
            <div className="proj-actions">
              <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Tell me when it ships
              </a>
            </div>
            <p className="proj-note">
              The app is still in development and not on the store yet. I am not putting screenshots or numbers here
              before they are real — once a build exists, this page changes with the actual shots and details.
            </p>
          </div>
        </header>

        <section className="proj-sec">
          <h2>What it is being built to do</h2>
          <div className="proj-grid">
            {features.map((f) => (
              <article className="proj-card" key={f.t}>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="proj-foot">
          <p>Want to try it before it ships and tell me what you think?</p>
          <a className="btn-coral" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            Message me on WhatsApp
          </a>
        </footer>
      </main>
    </>
  )
}
