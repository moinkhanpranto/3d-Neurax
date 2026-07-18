import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EnergyRing from '../../three/EnergyRing'
import './Technology.css'

gsap.registerPlugin(ScrollTrigger)

const techSpecs = [
  { label: 'Processing Architecture', value: 'Quantum-Neural Mesh v4', accent: '#38FDF8' },
  { label: 'Cognitive Bandwidth', value: '847 Petabytes/s', accent: '#3B82F6' },
  { label: 'Neural Pathways', value: '10²⁴ Active Connections', accent: '#7C3AED' },
  { label: 'Response Latency', value: '0.3 Milliseconds', accent: '#38FDF8' },
  { label: 'Learning Algorithm', value: 'Adaptive Synaptic AI', accent: '#3B82F6' },
  { label: 'Consciousness Layer', value: 'Distributed Hive Mind', accent: '#7C3AED' },
]

export default function Technology() {
  const sectionRef = useRef()
  const leftRef = useRef()
  const rightRef = useRef()
  const specsRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current.children,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      gsap.fromTo(specsRef.current.children,
        { opacity: 0, x: 20, y: 10 },
        {
          opacity: 1, x: 0, y: 0, duration: 0.7, stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      gsap.fromTo(rightRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1, scale: 1, duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rightRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="technology" className="technology section">
      <div className="grid-bg" style={{ opacity: 0.6 }} />

      <div className="container">
        <div className="tech-inner">
          {/* Left: text */}
          <div ref={leftRef} className="tech-left">
            <div className="tag">
              <span className="tag-dot" />
              Technology
            </div>
            <h2 className="text-display">
              Built on <br />
              <span className="gradient-text">Next-Gen</span><br />
              Architecture
            </h2>
            <div className="divider" />
            <p className="text-body">
              NEURAX runs on a proprietary quantum-neural processing layer —
              a breakthrough that makes traditional computing look prehistoric.
              Every component is engineered to operate at the speed of thought.
            </p>

            {/* Tech specs list */}
            <div ref={specsRef} className="tech-specs">
              {techSpecs.map((spec) => (
                <div key={spec.label} className="tech-spec-row">
                  <div className="tech-spec-label">{spec.label}</div>
                  <div className="tech-spec-value" style={{ color: spec.accent }}>
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D chip visualization */}
          <div ref={rightRef} className="tech-right">
            <div className="tech-canvas-wrap">
              <Canvas
                camera={{ position: [0, 0, 5], fov: 55 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]}
              >
                <Suspense fallback={null}>
                  <ambientLight intensity={0.2} />
                  <pointLight position={[3, 3, 3]} color="#38FDF8" intensity={4} />
                  <pointLight position={[-3, -3, 3]} color="#3B82F6" intensity={3} />
                  <EnergyRing radius={1.8} color="#38FDF8" speed={0.6} />
                </Suspense>
              </Canvas>

              {/* Decorative chip lines */}
              <div className="tech-chip-overlay">
                <div className="chip-line chip-line-1" />
                <div className="chip-line chip-line-2" />
                <div className="chip-line chip-line-3" />
                <div className="chip-corner chip-corner-tl" />
                <div className="chip-corner chip-corner-tr" />
                <div className="chip-corner chip-corner-bl" />
                <div className="chip-corner chip-corner-br" />
                <div className="chip-label chip-label-1">QNM-4</div>
                <div className="chip-label chip-label-2">847 PB/s</div>
                <div className="chip-label chip-label-3">ACTIVE</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
