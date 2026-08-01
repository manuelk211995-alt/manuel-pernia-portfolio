import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ScrambleText from './ScrambleText'
import TypewriterBio from './TypewriterBio'

const ROTATING_WORDS = ['PURPOSE', 'IMPACT', 'INTENT']

export default function HeroContent() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="pointer-events-none absolute inset-0 z-20 flex flex-col items-start justify-between px-4 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-24">
      <h1 className="flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-stroke-white font-display uppercase leading-none tracking-tight text-[clamp(17px,5.5vw,70px)]"
        >
          Design with
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="font-display uppercase leading-none text-[#CCFF00] text-[clamp(50px,16vw,180px)]"
        >
          <ScrambleText text={ROTATING_WORDS[wordIndex]} />
        </motion.span>
      </h1>

      <div className="flex justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <TypewriterBio className="text-right" />
        </motion.div>
      </div>
    </section>
  )
}
