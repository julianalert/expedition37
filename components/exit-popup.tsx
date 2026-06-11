'use client'

import Link from 'next/link'
import { useState, useEffect, useCallback } from 'react'

const DISMISS_KEY = 'detour-exit-popup-dismissed'
// Only show once per session after dismissal; set to a date string to suppress for longer
const SEEN_KEY = 'detour-exit-popup-seen'

export default function ExitPopup() {
  const [visible, setVisible] = useState(false)

  const open = useCallback(() => {
    if (typeof window === 'undefined') return
    if (localStorage.getItem(DISMISS_KEY)) return
    if (sessionStorage.getItem(SEEN_KEY)) return
    sessionStorage.setItem(SEEN_KEY, '1')
    setVisible(true)
  }, [])

  useEffect(() => {
    function handleMouseLeave(e: MouseEvent) {
      // Trigger when the cursor exits through the top of the viewport
      if (e.clientY <= 0) open()
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [open])

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-popup-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={dismiss}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-700" />

        <div className="px-8 py-8">
          {/* Close */}
          <button
            onClick={dismiss}
            aria-label="Close"
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-150"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Eyebrow */}
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-3">
            Before you go
          </p>

          <h2 id="exit-popup-title" className="text-2xl font-bold text-gray-900 mb-3 leading-snug">
            Still figuring out where to go?
          </h2>

          <p className="text-gray-600 mb-6">
            Tell us about your dream trip in 5 minutes. We'll send back a complete, personalised travel plan — itinerary, where to stay, restaurants, logistics and budget — all in 24 hours.
          </p>

          {/* Deliverables */}
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700 mb-7">
            {[
              '🗺 Day-by-day itinerary',
              '🏨 Where to stay',
              '🍽 Restaurant picks',
              '📋 Visa & logistics',
              '💸 Budget breakdown',
              '✏️ 1 round of revisions',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="https://guide.trydetour.com/form"
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-7 py-3 rounded-full hover:bg-indigo-700 transition-colors duration-150"
            >
              Plan my trip
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <button
              onClick={dismiss}
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors duration-150"
            >
              No thanks, I'll figure it out myself
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
