import { SiteHeader } from "@/components/site-header"
import { HudOverlay } from "@/components/hud-overlay"
import { Hero } from "@/components/hero"
import { StatsBar } from "@/components/stats-bar"
import { Services } from "@/components/services"
import { Pricing } from "@/components/pricing"
import { Gallery } from "@/components/gallery"
import { CtaContact } from "@/components/cta-contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HudOverlay />
      <SiteHeader />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <Pricing />
        <Gallery />
        <CtaContact />
      </main>
      <SiteFooter />
    </div>
  )
}
