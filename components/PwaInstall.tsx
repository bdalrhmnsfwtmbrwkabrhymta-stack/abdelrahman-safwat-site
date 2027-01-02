'use client'
import { useEffect, useState } from 'react'

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice?: Promise<{ outcome: string }> }

export default function PwaInstall() {
  const [evt, setEvt] = useState<BIPEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
      navigator.serviceWorker.register(base + '/sw.js', { scope: base + '/' }).catch(() => {})
    }
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setEvt(e as BIPEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setEvt(null)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (installed || !evt) return null

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await evt.prompt()
          const choice = await evt.userChoice
          if (choice && choice.outcome === 'accepted') setInstalled(true)
          setEvt(null)
        } catch {
          setEvt(null)
        }
      }}
      style={{
        position: 'fixed',
        insetInlineStart: '16px',
        bottom: '16px',
        zIndex: 60,
        border: 0,
        borderRadius: '999px',
        padding: '10px 18px',
        fontSize: '14px',
        fontWeight: 600,
        cursor: 'pointer',
        color: '#fff',
        background: '#1a1512',
        boxShadow: '0 8px 24px rgba(0,0,0,.22)',
      }}
    >
      ثبّت الموقع
    </button>
  )
}
