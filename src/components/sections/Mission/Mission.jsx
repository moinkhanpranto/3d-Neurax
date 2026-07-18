import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EnergyRing from '../../three/EnergyRing'
import './Mission.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '10²⁴', label: 'Neural Connections' },
  { value: '0.3ms', label: 'Response Time' },
  { value: '∞', label: 'Learning Capacity' },
  { value: '99.99%', label: 'Uptime Guarantee' },
]

export default function Mission() {
  const sectionRef = useRef()
  const textRef = useRef()
  const statsRef = useRef()
  const canvasRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(textRef.current.querySelectorAll('.mission-line'),
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Stats stagger
      gsap.fromTo(statsRef.current.children,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Canvas parallax
      gsap.to(canvasRef.current, {
        yPercent: -15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="mission" className="mission section">
      <div className="grid-bg" />

      {/* 3D Energy Ring */}
      <div ref={canvasRef} className="mission-canvas">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[3, 3, 3]} color="#38FDF8" intensity={3} />
            <pointLight position={[-3, -3, -3]} color="#7C3AED" intensity={2} />
            <EnergyRing radius={2} color="#38FDF8" speed={0.4} />
          </Suspense>
        </Canvas>
      </div>

      <div className="container">
        <div className="mission-inner">
          <div ref={textRef} className="mission-text">
            <div className="tag" style={{ display: 'inline-flex' }}>
              <span className="tag-dot" />
              Our Mission
            </div>

            <h2 className="text-display">
              <span className="clip-reveal"><span className="mission-line">Merging Human</span></span>
              <span className="clip-reveal"><span className="mission-line gradient-text-blue-cyan">Intelligence</span></span>
              <span className="clip-reveal"><span className="mission-line">With AI</span></span>
            </h2>

            <div className="divider" />

            <p className="text-body mission-body">
              NEURAX is not just software. It's a new paradigm of existence — where
              the boundaries between human thought and machine intelligence dissolve,
              creating a unified consciousness that amplifies every aspect of human potential.
            </p>

            <p className="text-body mission-body" style={{ marginTop: '20px' }}>
              Built on a foundation of quantum-neural architecture, NEURAX adapts to
              your unique cognitive fingerprint in real time, evolving with every
              thought, idea, and experience you have.
            </p>

            <button className="btn-ghost" style={{ marginTop: '36px' }}>
              Learn About Our Vision
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="mission-stats">
            {stats.map((s) => (
              <div key={s.label} className="mission-stat glass-card">
                <span className="mission-stat-value gradient-text">{s.value}</span>
                <span className="mission-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
