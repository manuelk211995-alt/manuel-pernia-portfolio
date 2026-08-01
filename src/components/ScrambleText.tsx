import { useEffect, useState } from 'react'

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

interface ScrambleTextProps {
  text: string
  className?: string
}

export default function ScrambleText({ text, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    let rafId = 0
    const duration = text.length * 60
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const settled = Math.floor(progress * text.length)
      let out = text.slice(0, settled)
      for (let i = settled; i < text.length; i++) {
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      }
      setDisplay(out)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [text])

  return <span className={className}>{display}</span>
}
