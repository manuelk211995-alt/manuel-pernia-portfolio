interface HeaderProps {
  onCommission: () => void
}

const LINKS = ['ARCHIVE', 'PROCESS', 'LABS']

export default function Header({ onCommission }: HeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <nav className="flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5">
        <a href="#top" className="group flex items-center gap-3" aria-label="Manuel Pernia — home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CCFF00] text-lg text-black transition-transform duration-500 ease-out group-hover:rotate-180">
            ✦
          </span>
          <span className="font-display text-lg uppercase tracking-widest sm:text-2xl">
            Manuel Pernia
          </span>
        </a>

        <div className="hidden items-center gap-8 font-mono text-xs tracking-wider text-white/60 md:flex">
          {LINKS.map((link) => (
            <a key={link} href="#top" className="transition-colors hover:text-white">
              {link}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onCommission}
          className="border border-[#CCFF00]/40 px-4 py-2 font-mono text-xs tracking-widest text-[#CCFF00] transition-colors duration-300 hover:bg-[#CCFF00] hover:text-black"
        >
          COMMISSION
        </button>
      </nav>
    </header>
  )
}
