'use client'

import { useEffect } from 'react'

export default function LangFix() {
  useEffect(() => {
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
    return () => {
      document.documentElement.lang = 'ar'
      document.documentElement.dir = 'rtl'
    }
  }, [])
  return null
}
