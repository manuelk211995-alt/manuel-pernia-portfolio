const MARQUEE_COPY = 'MANUEL PERNIA // DESARROLLADOR FULL STACK //'

export default function FooterMarquee() {
  return (
    <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-30 overflow-hidden">
      <div className="animate-marquee flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((half) => (
          <span key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-stroke-white-15 pr-4 font-mono text-[clamp(12px,1.8vw,26px)] uppercase tracking-widest"
              >
                {MARQUEE_COPY}
              </span>
            ))}
          </span>
        ))}
      </div>
    </footer>
  )
}
