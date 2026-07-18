import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Stars } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NeuralSphere from '../../three/NeuralSphere'
import ParticleField from '../../three/ParticleField'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef()
  const titleRef = useRef()
  const subtitleRef = useRef()
  const ctaRef = useRef()
  const scrollRef = useRef()
  const canvasWrapRef = useRef()
  const tagRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({ delay: 4.2 })

    tl.fromTo(tagRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
    .fromTo(titleRef.current.querySelectorAll('.hero-title-line'),
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: 'power4.out' },
      '-=0.4'
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(ctaRef.current.children,
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.2'
    )

    // Parallax on scroll
    gsap.to(canvasWrapRef.current, {
      yPercent: 20,
      scale: 0.9,
      opacity: 0.3,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      }
    })

    gsap.to(titleRef.current, {
      yPercent: -25,
      opacity: 0,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '60% top',
        scrub: 1,
      }
    })

    gsap.to(ctaRef.current, {
      opacity: 0,
      y: -30,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: '10% top',
        end: '50% top',
        scrub: 1,
      }
    })
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="hero section">
      {/* 3D Canvas */}
      <div ref={canvasWrapRef} className="hero-canvas-wrap">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <pointLight position={[4, 4, 4]} color="#3B82F6" intensity={2} />
            <pointLight position={[-4, -4, -4]} color="#7C3AED" intensity={1.5} />
            <pointLight position={[0, 4, -4]} color="#38FDF8" intensity={1} />
            <NeuralSphere radius={2.2} particleCount={2500} />
            <ParticleField count={600} spread={18} />
            <Stars radius={80} depth={60} count={3000} factor={3} saturation={0} fade speed={0.5} />
          </Suspense>
        </Canvas>
      </div>

      {/* Lens flares */}
      <div className="hero-flare hero-flare-1" />
      <div className="hero-flare hero-flare-2" />
      <div className="hero-flare hero-flare-3" />

      {/* Aurora background */}
      <div className="hero-aurora" />

      {/* Content */}
      <div className="hero-content container">
        <div ref={tagRef} className="tag" style={{ opacity: 0 }}>
          <span className="tag-dot" />
          Introducing NEURAX OS v1.0
        </div>

        <h1 ref={titleRef} className="hero-title text-hero">
          <span className="clip-reveal"><span className="hero-title-line">The Future</span></span>
          <span className="clip-reveal"><span className="hero-title-line gradient-text">Starts Here.</span></span>
        </h1>

        <p ref={subtitleRef} className="hero-subtitle" style={{ opacity: 0 }}>
          An AI Operating System that merges human cognition<br />
          with artificial intelligence — redefining what's possible.
        </p>

        <div ref={ctaRef} className="hero-cta">
          <button className="btn-primary">
            Experience NEURAX
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button className="btn-ghost">Watch Demo</button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="hero-scroll" style={{ opacity: 0 }}>
        <div className="hero-scroll-line" />
        <span className="hero-scroll-text">Scroll to explore</span>
      </div>

      {/* Bottom gradient fade */}
      <div className="hero-fade" />
    </section>
  )
}
