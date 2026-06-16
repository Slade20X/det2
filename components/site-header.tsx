"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"

const NAV = [
  { label: "Usługi", href: "#uslugi" },
  { label: "Cennik", href: "#cennik" },
  { label: "Galeria", href: "#galeria" },
  { label: "Kontakt", href: "#kontakt" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-black/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="hazard-stripes inline-block size-7 rounded-sm border-2 border-black" />
          <span className="font-display text-2xl leading-none tracking-wide">
            LOS SANTOS<span className="text-primary"> DETAILING</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#kontakt"
          className="hidden items-center gap-2 bg-primary px-4 py-2 font-display text-lg tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          <Phone className="size-4" aria-hidden="true" />
          UMÓW WIZYTĘ
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center border-2 border-border text-foreground md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t-2 border-black/60 bg-background px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-display text-2xl tracking-wide"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#kontakt"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 bg-primary px-4 py-3 font-display text-xl text-primary-foreground"
              >
                <Phone className="size-4" /> UMÓW WIZYTĘ
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
