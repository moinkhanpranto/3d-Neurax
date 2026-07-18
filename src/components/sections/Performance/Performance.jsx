import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Performance.css'

gsap.registerPlugin(ScrollTrigger)

const metrics = [
  { label: 'Faster Decision Making', value: 10000, unit: 'x', accent: '#38FDF8' },
  { label: 'Memory Retention', value: 99.99, unit: '%', accent: '#3B82F6' },
  { label: 'Creative Output', value: 847, unit: '%↑', accent: '#7C3AED' },
  { label: 'Response Time', value: 0.3, unit: 'ms', accent: '#38FDF8' },
]

const bars = [
  { label: 'Without NEURAX', value: 8, color: 'rgba(255,255,255,0.15)' },
  { label: 'With NEURAX', value: 98, color: 'linear-gradient(90deg, #3B82F6, #38FDF8)' },
]

export default function Performance() {
  const sectionRef = useRef()
  const metricsRef = useRef()
  const barsRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate counter numbers
      const counters = metricsRef.current.querySelectorAll('.perf-value')
      counters.forEach((el, i) => {
        const target = metrics[i].value
        const isDecimal = target < 10
        gsap.fromTo({ val: 0 },
          { val: 0 },
          {
            val: target,
            duration: 2.5,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = isDecimal
                ? this.targets()[0].val.toFixed(1)
                : Math.round(this.targets()[0].val).toLocaleString()
            },
            scrollTrigger: {
              trigger: metricsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reset',
            }
          }
        )
      })

      // Metric cards
      gsap.fromTo(metricsRef.current.children,
        { opacity: 0, y: 50, scale: 0.92 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: metricsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Bars
      gsap.fromTo('.perf-bar-fill',
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1, duration: 1.5, stagger: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: barsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="performance section">
      <div className="grid-bg" style={{ opacity: 0.5 }} />

      <div className="container">
        <div className="perf-header">
          <div className="tag">
            <span className="tag-dot" />
            Performance
          </div>
          <h2 className="text-display">
            Numbers That<br />
            <span className="gradient-text">Defy Reality</span>
          </h2>
          <p className="text-body" style={{ maxWidth: '440px', margin: '0 auto' }}>
            NEURAX doesn't improve performance by percentages. It redefines what performance means.
          </p>
        </div>

        {/* Metric counters */}
        <div ref={metricsRef} className="perf-metrics">
          {metrics.map((m) => (
            <div key={m.label} className="perf-metric glass-card">
              <div className="perf-value-wrap">
                <span className="perf-value" style={{ color: m.accent }}>0</span>
                <span className="perf-unit" style={{ color: m.accent }}>{m.unit}</span>
              </div>
              <span className="perf-label">{m.label}</span>
            </div>
          ))}
        </div>

        {/* Comparison bars */}
        <div ref={barsRef} className="perf-comparison glass-card">
          <h3 className="perf-comparison-title">Human Cognitive Performance</h3>
          {bars.map((b) => (
            <div key={b.label} className="perf-bar-row">
              <span className="perf-bar-label">{b.label}</span>
              <div className="perf-bar-track">
                <div
                  className="perf-bar-fill"
                  style={{
                    width: `${b.value}%`,
                    background: b.color,
                  }}
                />
              </div>
              <span className="perf-bar-pct">{b.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
