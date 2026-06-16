"use client"

import type React from "react"
import { useState } from "react"
import { Phone, MapPin, Clock, Send } from "lucide-react"

export function CtaContact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="kontakt" className="border-t-2 border-black/60 bg-secondary/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <div>
          <span className="font-sans text-sm font-bold uppercase tracking-[0.25em] text-accent">
            Ostatnia misja
          </span>
          <h2 className="mt-2 font-display text-5xl leading-[0.9] tracking-wide text-stamp md:text-6xl">
            UMÓW <span className="text-primary">WIZYTĘ</span>
          </h2>
          <p className="mt-4 max-w-md font-sans text-lg leading-relaxed text-muted-foreground">
            Zostaw namiar, oddzwaniamy w 24h z wyceną. Bez gadania, bez ściemy —
            tylko czysta robota.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center border-2 border-primary text-primary">
                <Phone className="size-5" />
              </span>
              <div>
                <p className="font-display text-xl tracking-wide">+48 555 013 337</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  pon–sob 8:00–19:00
                </p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center border-2 border-primary text-primary">
                <MapPin className="size-5" />
              </span>
              <div>
                <p className="font-display text-xl tracking-wide">ul. Vinewood 12</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  hala 4 · Los Santos
                </p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center border-2 border-primary text-primary">
                <Clock className="size-5" />
              </span>
              <div>
                <p className="font-display text-xl tracking-wide">Express 24h</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  na telefon, dopłata 30%
                </p>
              </div>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-4 border-black bg-card p-6 shadow-[6px_6px_0_rgba(0,0,0,0.5)] md:p-8"
        >
          {sent ? (
            <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
              <span className="hazard-stripes mb-4 inline-block size-12 rounded-sm border-2 border-black" />
              <h3 className="font-display text-3xl tracking-wide text-primary">
                MISJA PRZYJĘTA
              </h3>
              <p className="mt-2 font-sans text-muted-foreground">
                Dzięki! Oddzwonimy z wyceną w ciągu 24 godzin.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <Field label="Imię / ksywka" id="name" placeholder="np. Franklin" />
              <Field label="Telefon" id="phone" type="tel" placeholder="+48 ..." />
              <div>
                <label
                  htmlFor="package"
                  className="mb-1 block font-sans text-xs font-bold uppercase tracking-widest text-muted-foreground"
                >
                  Pakiet
                </label>
                <select
                  id="package"
                  className="w-full border-2 border-border bg-background px-3 py-2.5 font-sans text-foreground outline-none focus:border-primary"
                >
                  <option>STREET — od 299 zł</option>
                  <option>HEIST — od 899 zł</option>
                  <option>KINGPIN — od 1899 zł</option>
                  <option>Nie wiem, doradźcie</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="msg"
                  className="mb-1 block font-sans text-xs font-bold uppercase tracking-widest text-muted-foreground"
                >
                  Auto / uwagi
                </label>
                <textarea
                  id="msg"
                  rows={3}
                  placeholder="Marka, model i co Cię gryzie..."
                  className="w-full resize-none border-2 border-border bg-background px-3 py-2.5 font-sans text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-primary px-5 py-3.5 font-display text-2xl tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Send className="size-5" /> WYŚLIJ ZGŁOSZENIE
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  type = "text",
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block font-sans text-xs font-bold uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full border-2 border-border bg-background px-3 py-2.5 font-sans text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
