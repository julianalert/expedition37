import Link from 'next/link'

const DELIVERABLES = [
  { icon: '🗺', label: 'Day-by-day itinerary' },
  { icon: '🏨', label: 'Where to stay (3 tiers)' },
  { icon: '🍽', label: 'Restaurant & hidden gem picks' },
  { icon: '📋', label: 'Visa, transport & logistics' },
  { icon: '💸', label: 'Budget breakdown per person' },
]

interface DetourBriefSectionProps {
  className?: string
}

export default function DetourBriefSection({ className }: DetourBriefSectionProps) {
  return (
    <section className={className ?? 'max-w-8xl mx-auto px-4 sm:px-6 pb-8 md:pb-12'}>
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 to-indigo-800 px-6 py-10 md:px-12 md:py-12">
        {/* Subtle background pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative md:flex md:items-center md:gap-12">
          {/* Left: copy */}
          <div className="md:flex-1 mb-8 md:mb-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-100 mb-4">
              <span>Done-for-you trip planning</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-snug">
              Your trip, fully planned{' '}
              <span className="font-nycd font-normal text-indigo-200">in 24 hours</span>
            </h2>

            <p className="text-indigo-100 mb-6 max-w-md">
              Tell us about your dream trip. We'll send back a complete, personalised travel plan — destination picks, itinerary, where to stay, restaurants and every practical detail.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="https://guide.trydetour.com/form"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow-sm hover:bg-indigo-50 transition-colors duration-150"
              >
                Plan my trip
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <span className="text-sm text-indigo-200">5 minute form · inbox in 24h</span>
            </div>
          </div>

          {/* Right: deliverables list */}
          <div className="md:w-72 shrink-0">
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-1">
                What's inside your brief
              </p>
              {DELIVERABLES.map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-sm text-white">
                  <span className="text-base leading-none">{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-white/20 text-xs text-indigo-200">
                <span>Beautifully formatted PDF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
