import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NeuralSphere from '../../three/NeuralSphere'
import './AICore.css'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: '⚡',
    title: 'Synaptic Speed',
    desc: 'Process thoughts at quantum speeds. Your ideas become reality before you finish thinking them.',
    color: '#38FDF8'
  },
  {
    icon: '🧬',
    title: 'Neural Binding',
    desc: 'NEURAX binds to your unique cognitive pattern, creating a personalized intelligence layer.',
    color: '#3B82F6'
  },
  {
    icon: '∞',
    title: 'Infinite Memory',
    desc: 'Never lose a thought. Every experience, idea, and memory stored with perfect fidelity.',
    color: '#7C3AED'
  },
  {
    icon: '🌐',
    title: 'Hive Intelligence',
    desc: 'Access the collective intelligence of millions of NEURAX users, anonymized and amplified.',
    color: '#38FDF8'
  },
  {
    icon: '🔒',
    title: 'Quantum Privacy',
    desc: 'Your mind is yours alone. Quantum-encrypted, zero-knowledge architecture.',
    color: '#3B82F6'
  },
  {
    icon: '🚀',
    title: 'Reality Bridge',
    desc: 'Seamlessly bridge physical and digital realities through our spatial computing interface.',
    color: '#7C3AED'
  },
]

export default function AICore() {
  const sectionRef = useRef()
  const cardsRef = useRef()
  const titleRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      gsap.fromTo(cardsRef.current.children,
        { opacity: 0, y: 60, scale: 0.92 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="ai-core" className="aicore section">
      <div className="grid-bg" />

      {/* Background sphere */}
      <div className="aicore-bg-sphere">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.1} />
            <pointLight position={[5, 5, 5]} color="#7C3AED" intensity={2} />
            <NeuralSphere radius={3} particleCount={1200} />
          </Suspense>
        </Canvas>
      </div>

      <div className="container">
        <div ref={titleRef} className="aicore-header">
          <div className="tag">
            <span className="tag-dot" />
            AI Core
          </div>
          <h2 className="text-display aicore-title">
            Six Pillars of<br />
            <span className="gradient-text">Augmented Mind</span>
          </h2>
          <p className="text-body aicore-desc">
            NEURAX is built on six fundamental technologies that together create
            an unprecedented level of human-AI symbiosis.
          </p>
        </div>

        <div ref={cardsRef} className="aicore-grid">
          {features.map((feat) => (
            <div key={feat.title} className="aicore-card glass-card" data-cursor-hover>
              <div className="aicore-card-icon" style={{ color: feat.color }}>
                <span className="aicore-icon-glow" style={{ background: feat.color }} />
                {feat.icon}
              </div>
              <h3 className="aicore-card-title">{feat.title}</h3>
              <p className="aicore-card-desc">{feat.desc}</p>
              <div className="aicore-card-line" style={{ background: feat.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
