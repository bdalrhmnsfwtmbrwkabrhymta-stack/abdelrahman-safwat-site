'use client'
import { useState } from 'react'

type Video = { id: string; title: string; published: string }

const QUALITIES = ['maxresdefault', 'sddefault', 'hqdefault']
const WIDTHS = [1280, 640, 480]
const HEIGHTS = [720, 480, 360]

function Thumb({ id, title }: { id: string; title: string }) {
  const [q, setQ] = useState(0)
  const src = 'https://i.ytimg.com/vi/' + id + '/' + QUALITIES[q] + '.jpg'
  const srcSet = QUALITIES.map((name, i) => 'https://i.ytimg.com/vi/' + id + '/' + name + '.jpg ' + WIDTHS[i] + 'w').join(', ')
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes="(max-width: 700px) 92vw, 300px"
      width={WIDTHS[q]}
      height={HEIGHTS[q]}
      alt={title}
      loading="lazy"
      decoding="async"
      onError={() => setQ((n) => (n < QUALITIES.length - 1 ? n + 1 : n))}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  )
}

export default function VideoGrid({ videos, lang }: { videos: Video[]; lang?: 'ar' | 'en' }) {
  const [playing, setPlaying] = useState<string | null>(null)
  if (!videos || videos.length === 0) return null
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '18px',
        marginTop: '28px',
      }}
    >
      {videos.map((v) => (
        <div
          key={v.id}
          style={{
            background: '#fff',
            borderRadius: '14px',
            overflow: 'hidden',
            boxShadow: '0 6px 20px rgba(0,0,0,.08)',
          }}
        >
          <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000' }}>
            {playing === v.id ? (
              <iframe
                src={'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0'}
                title={v.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(v.id)}
                aria-label={v.title}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                  padding: 0,
                  cursor: 'pointer',
                  background: '#000',
                }}
              >
                <Thumb id={v.id} title={v.title} />
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: 'rgba(0,0,0,.55)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </button>
            )}
          </div>
          <div style={{ padding: '12px 14px' }}>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.5 }}>{v.title}</p>
            <a
              href={'https://www.youtube.com/watch?v=' + v.id}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '12px', color: '#888', display: 'inline-block', marginTop: '6px' }}
            >
              {lang === 'en' ? 'Watch on YouTube' : 'شوف على يوتيوب'}
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}
