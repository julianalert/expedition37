'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const DISMISS_KEY = 'detour-brief-bar-dismissed'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const dismissed = localStorage.getItem(DISMISS_KEY)
      if (!dismissed) setVisible(true)
    }
  }, [])

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="relative sticky top-0 z-50 bg-indigo-600 text-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center gap-x-3 py-2.5 text-sm font-medium">
          <span className="hidden sm:inline text-indigo-200">New</span>
          <Link
            href="https://guide.trydetour.com/form"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-x-2 hover:text-indigo-100 transition-colors duration-150"
          >
            Trip planning taking too long? Get your full personalised trip brief in 24h
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          <button
            onClick={dismiss}
            aria-label="Dismiss announcement"
            className="absolute right-4 sm:right-6 text-indigo-200 hover:text-white transition-colors duration-150"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
