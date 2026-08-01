import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ParticleBackground from './components/ParticleBackground'
import Header from './components/Header'
import HeroContent from './components/HeroContent'
import HeroImage from './components/HeroImage'
import FooterMarquee from './components/FooterMarquee'
import InfoDrawer from './components/InfoDrawer'

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#000000]">
      <div id="top" className="absolute inset-0 z-0">
        <ParticleBackground />
      </div>

      <main className="relative flex flex-1 flex-col">
        <HeroImage />
        <HeroContent />
      </main>

      <Header onCommission={() => setDrawerOpen(true)} />
      <FooterMarquee />

      <AnimatePresence>
        {drawerOpen && <InfoDrawer onClose={() => setDrawerOpen(false)} />}
      </AnimatePresence>
    </div>
  )
}
