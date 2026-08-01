import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const RANGE = 260
const MAX_SCALE = 1.04
const MAX_SHIFT = 16

export default function HeroImage() {
  const imgRef = useRef<HTMLImageElement>(null)

  const scale = useMotionValue(1)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const smoothScale = useSpring(scale, { stiffness: 120, damping: 18, mass: 0.6 })
  const smoothX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.6 })
  const smoothY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.6 })

  useEffect(() => {
    const onPointerMove = (event: MouseEvent) => {
      const img = imgRef.current
      if (!img) return
      const rect = img.getBoundingClientRect()

      const dxOut = Math.max(rect.left - event.clientX, event.clientX - rect.right, 0)
      const dyOut = Math.max(rect.top - event.clientY, event.clientY - rect.bottom, 0)
      const dist = Math.sqrt(dxOut * dxOut + dyOut * dyOut)
      const proximity = Math.max(0, 1 - dist / RANGE)

      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / (rect.width / 2)))
      const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / (rect.height / 2)))

      scale.set(1 + proximity * (MAX_SCALE - 1))
      x.set(-nx * proximity * MAX_SHIFT)
      y.set(-ny * proximity * MAX_SHIFT * 0.6)
    }

    window.addEventListener('mousemove', onPointerMove)
    return () => window.removeEventListener('mousemove', onPointerMove)
  }, [scale, x, y])

  return (
    <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 flex h-[85%] w-full -translate-x-1/2 items-end justify-center sm:h-[100%] md:h-[110%]">
      <motion.img
        ref={imgRef}
        src="/hero.png"
        alt="Manuel Pernia"
        data-hero="true"
        draggable={false}
        style={{ scale: smoothScale, x: smoothX, y: smoothY }}
        className="pointer-events-none h-full w-auto select-none object-contain brightness-95 grayscale contrast-125 drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] will-change-transform"
      />
    </div>
  )
}
