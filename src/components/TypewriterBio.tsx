import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const BIO =
  "Soy Manuel Pernia — desarrollador full stack creando experiencias digitales audaces y de alto contraste: intuitivas, impactantes y hechas para destacar."
const LOOP_MS = 7000

interface TypewriterBioProps {
  className?: string
}

export default function TypewriterBio({ className = '' }: TypewriterBioProps) {
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCycle((c) => c + 1), LOOP_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <p
      key={cycle}
      className={`max-w-xl font-sans text-sm font-light leading-relaxed text-white/70 sm:text-base ${className}`}
      aria-label={BIO}
    >
      {BIO.split('').map((char, index) => (
        <motion.span
          key={`${cycle}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.02, duration: 0.05 }}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </p>
  )
}
