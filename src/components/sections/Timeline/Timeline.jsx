import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Timeline.css'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  {
    year: '2024',
    phase: 'Genesis',
    title: 'Neural Architecture Born',
    desc: 'The quantum-neural mesh prototype achieves first successful human-AI binding.',
    color: '#3B82F6',
    icon: '🧠',
  },
  {
    year: '2025',
    phase: 'Alpha',
    title: 'Synaptic Synchronization',
    desc: 'NEURAX achieves 99.7% cognitive alignment accuracy. The first testers describe it as telepathy.',
    color: '#38FDF8',
    icon: '⚡',
  },
  {
    year: '2026',
    phase: 'Beta',
    title: 'Hive Intelligence Launch',
    desc: '10,000 beta users form the first distributed human-AI consciousness network.',
    color: '#7C3AED',
    icon: '🌐',
  },
  {
    year: '2027',
    phase: 'LIVE NOW',
    title: 'NEURAX OS v1.0',
    desc: 'The future of human intelligence is here. NEURAX launches to the world.',
    color: '#38FDF8',
    icon: '🚀',
    current: true,
  },
  {
    year: '2028',
    phase: 'Evolution',
    title: 'Reality Bridge Protocol',
    desc: 'Full spatial computing integration. Physical and digital realities merge seamlessly.',
    color: '#3B82F6',
    icon: '∞',
    future: true,
  },
  {
    year: '2030',
    phase: 'Singularity',
    title: 'The Convergence',
    desc: 'Humanity reaches full cognitive symbiosis with AI. The age of augmented intelligence begins.',
    color: '#7C3AED',
    icon: '✦',
    future: true,
  },
]

export default function Timeline() {
  const sectionRef = useRef()
  const itemsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, i) => {
        if (!item) return
        gsap.fromTo(item,
          {
            opacity: 0,
            x: i % 2 === 0 ? -60 : 60,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        )
      })

      // Animate the central line
      gsap.fromTo('.timeline-line-fill',
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.timeline-track',
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 1,
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="timeline" className="timeline-section section">
      <div className="grid-bg" style={{ opacity: 0.5 }} />

      <div className="container">
        <div className="timeline-header">
          <div className="tag">
            <span className="tag-dot" />
            Timeline
          </div>
          <h2 className="text-display">
            The Road to<br />
            <span className="gradient-text">Convergence</span>
          </h2>
          <p className="text-body" style={{ maxWidth: '480px', margin: '0 auto' }}>
            From a bold idea to a paradigm-shifting reality — witness the evolution of NEURAX.
          </p>
        </div>

        <div className="timeline-track">
          {/* Central line */}
          <div className="timeline-line">
            <div className="timeline-line-fill" />
          </div>

          {milestones.map((m, i) => (
            <div
              key={m.year}
              ref={el => { itemsRef.current[i] = el }}
              className={`timeline-item ${i % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'} ${m.current ? 'timeline-item--current' : ''} ${m.future ? 'timeline-item--future' : ''}`}
            >
              {/* Node */}
              <div className="timeline-node" style={{ borderColor: m.color }}>
                <span className="timeline-node-icon">{m.icon}</span>
                {m.current && <div className="timeline-node-pulse" style={{ background: m.color }} />}
              </div>

              {/* Card */}
              <div className="timeline-card glass-card">
                <div className="timeline-meta">
                  <span className="timeline-year" style={{ color: m.color }}>{m.year}</span>
                  <span className={`timeline-phase ${m.current ? 'timeline-phase--live' : ''}`}>
                    {m.current && <span className="live-dot" />}
                    {m.phase}
                  </span>
                </div>
                <h3 className="timeline-card-title">{m.title}</h3>
                <p className="timeline-card-desc">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
