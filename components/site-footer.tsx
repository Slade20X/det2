export function SiteFooter() {
  return (
    <footer className="border-t-2 border-black bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="hazard-stripes inline-block size-7 rounded-sm border-2 border-black" />
            <span className="font-display text-2xl tracking-wide">
              LOS SANTOS<span className="text-primary"> DETAILING</span>
            </span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {["Usługi", "Cennik", "Galeria", "Kontakt"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="font-sans text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-center md:flex-row md:text-left">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Los Santos Detailing — fikcyjne studio
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Parodia stylistyki GTA · do celów demonstracyjnych
          </p>
        </div>
      </div>
    </footer>
  )
}
