import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NeuralSphere from '../../three/NeuralSphere'
import './CTA.css'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef()
  const titleRef = useRef()
  const subRef = useRef()
  const btnRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      })

      tl.fromTo(titleRef.current.querySelectorAll('.cta-line'),
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out' }
      )
      .fromTo(subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(btnRef.current.children,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' },
        '-=0.5'
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="get-started" className="cta-section section">
      {/* 3D sphere */}
      <div className="cta-canvas">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.15} />
            <pointLight position={[5, 5, 5]} color="#3B82F6" intensity={3} />
            <pointLight position={[-5, -5, -5]} color="#7C3AED" intensity={2} />
            <NeuralSphere radius={3.5} particleCount={2000} />
            <Stars radius={100} depth={80} count={4000} factor={4} saturation={0} fade speed={0.3} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient burst */}
      <div className="cta-burst" />

      <div className="container">
        <div className="cta-inner">
          <h2 ref={titleRef} className="text-hero cta-title">
            <span className="clip-reveal"><span className="cta-line">The Future</span></span>
            <span className="clip-reveal"><span className="cta-line">of Intelligence</span></span>
            <span className="clip-reveal"><span className="cta-line gradient-text">Is You.</span></span>
          </h2>

          <p ref={subRef} className="cta-subtitle" style={{ opacity: 0 }}>
            Join the first generation of augmented humans.<br />
            NEURAX OS is accepting applications for early access.
          </p>

          <div ref={btnRef} className="cta-actions">
            <button className="btn-primary cta-btn-primary">
              Apply for Early Access
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="btn-ghost">
              Schedule a Demo
            </button>
          </div>

          <div className="cta-trust">
            <div className="cta-trust-item">
              <span className="cta-trust-value gradient-text">10,000+</span>
              <span className="cta-trust-label">Beta Users</span>
            </div>
            <div className="cta-trust-divider" />
            <div className="cta-trust-item">
              <span className="cta-trust-value gradient-text">147</span>
              <span className="cta-trust-label">Countries</span>
            </div>
            <div className="cta-trust-divider" />
            <div className="cta-trust-item">
              <span className="cta-trust-value gradient-text">∞</span>
              <span className="cta-trust-label">Potential</span>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-fade" />
    </section>
  )
}
