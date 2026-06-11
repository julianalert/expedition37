import Header from '@/components/ui/header'
import Footer from '@/components/ui/footer'
import StickyHandler from '@/components/sticky-handler'
import DetourBriefSection from '@/components/detour-brief-section'

export default function TravelPlannerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      
      <main className="grow">
        {children}
      </main>

      <div className="bg-slate-50 border-t border-gray-100">
        <DetourBriefSection className="max-w-8xl mx-auto px-4 sm:px-6 py-8 md:py-12" />
      </div>
      <Footer />
      
      {/* Client-side sticky functionality */}
      <StickyHandler />
    </>
  )
}
