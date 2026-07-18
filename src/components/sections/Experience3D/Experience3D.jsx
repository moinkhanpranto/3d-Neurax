import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FloatingCubes from '../../three/FloatingCubes'
import WireframeLandscape from '../../three/WireframeLandscape'
import ParticleField from '../../three/ParticleField'
import './Experience3D.css'

gsap.registerPlugin(ScrollTrigger)

export default function Experience3D() {
  const sectionRef = useRef()
  const textRef = useRef()
  const overlayRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Camera-like zoom effect on scroll
      gsap.to(overlayRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'top center',
          scrub: 1,
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="experience-3d" className="experience-3d section">
      {/* Entrance fade */}
      <div ref={overlayRef} className="exp-overlay" />

      {/* Full canvas takeover */}
      <div className="exp-canvas">
        <Canvas
          camera={{ position: [0, 1.5, 7], fov: 65 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.15} />
            <pointLight position={[5, 5, 5]} color="#3B82F6" intensity={3} />
            <pointLight position={[-5, -3, -5]} color="#7C3AED" intensity={2} />
            <pointLight position={[0, 8, 0]} color="#38FDF8" intensity={2} />
            <FloatingCubes count={14} />
            <WireframeLandscape />
            <ParticleField count={500} spread={22} />
          </Suspense>
        </Canvas>
      </div>

      {/* Animated grid lines overlay */}
      <div className="exp-grid" />

      {/* Center text */}
      <div ref={textRef} className="exp-content">
        <div className="tag" style={{ justifyContent: 'center', opacity: 0, animation: 'none' }}>
          <span className="tag-dot" />
          3D Experience
        </div>
        <h2 className="text-display exp-title">
          <span className="gradient-text-blue-cyan">Enter the</span><br />
          Neural Dimension
        </h2>
        <p className="text-body" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
          A spatial computing environment where thought becomes architecture.
          Explore the infinite landscape of connected intelligence.
        </p>
      </div>

      {/* Corner decorations */}
      <div className="exp-corner exp-corner-tl" />
      <div className="exp-corner exp-corner-tr" />
      <div className="exp-corner exp-corner-bl" />
      <div className="exp-corner exp-corner-br" />
    </section>
  )
}
