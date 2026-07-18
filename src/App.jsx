import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Components
import CustomCursor from './components/cursor/Cursor'
import LoadingScreen from './components/loading/LoadingScreen'
import Navigation from './components/navigation/Navigation'
import Hero from './components/sections/Hero/Hero'
import Mission from './components/sections/Mission/Mission'
import Experience3D from './components/sections/Experience3D/Experience3D'
import Technology from './components/sections/Technology/Technology'
import AICore from './components/sections/AICore/AICore'
import Performance from './components/sections/Performance/Performance'
import Timeline from './components/sections/Timeline/Timeline'
import Demo from './components/sections/Demo/Demo'
import Testimonials from './components/sections/Testimonials/Testimonials'
import CTA from './components/sections/CTA/CTA'
import Footer from './components/sections/Footer/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [lenisReady, setLenisReady] = useState(false)

  useEffect(() => {
    if (!loading) {
      // Init Lenis smooth scroll
      const lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
      })

      lenis.on('scroll', ScrollTrigger.update)

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
      })
      gsap.ticker.lagSmoothing(0)

      setLenisReady(true)

      return () => {
        lenis.destroy()
        gsap.ticker.remove(lenis.raf)
      }
    }
  }, [loading])

  const handleLoadComplete = () => {
    setLoading(false)
    // Slight delay to let everything mount
    setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)
  }

  return (
    <>
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Loading */}
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Main site */}
      {!loading && (
        <main>
          <Navigation />
          <Hero />
          <Mission />
          <Experience3D />
          <Technology />
          <AICore />
          <Performance />
          <Timeline />
          <Demo />
          <Testimonials />
          <CTA />
          <Footer />
        </main>
      )}
    </>
  )
}
