'use client'

import dynamic from 'next/dynamic'

const CardCanvas = dynamic(() => import('./CardCanvas'), { ssr: false })

export default function CardModel({ kind }: { kind: string }) {
  return (
    <div className="u-model" aria-hidden="true">
      <CardCanvas kind={kind} />
    </div>
  )
}
