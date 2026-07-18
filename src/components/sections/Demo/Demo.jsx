import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Demo.css'

gsap.registerPlugin(ScrollTrigger)

const demoQueries = [
  { query: 'Analyze global market trends for Q4', response: 'Accessing neural network... 847 data sources synthesized. Markets show 23% convergence toward quantum computing. NEURAX recommends 3 key pivots.' },
  { query: 'Compose a symphony in the style of the future', response: 'Composing... Blending 10^6 musical patterns. Your opus: "Neural Cascade in D-Quantum Major" — a 7-movement journey through synthetic consciousness.' },
  { query: 'Solve the protein folding problem', response: 'Computing... 10^24 molecular configurations tested in 0.3ms. Solution found. Uploading breakthrough to hive consciousness. Medicine just changed forever.' },
]

export default function Demo() {
  const sectionRef = useRef()
  const [activeQuery, setActiveQuery] = useState(0)
  const [typing, setTyping] = useState('')
  const [response, setResponse] = useState('')
  const [isTypingQ, setIsTypingQ] = useState(false)
  const [isTypingR, setIsTypingR] = useState(false)
  const [showCursor, setShowCursor] = useState(true)
  const timeoutRef = useRef()

  const runDemo = (idx) => {
    setActiveQuery(idx)
    setTyping('')
    setResponse('')
    setIsTypingQ(true)
    setIsTypingR(false)

    const q = demoQueries[idx].query
    const r = demoQueries[idx].response

    let qi = 0
    const typeQuery = () => {
      if (qi <= q.length) {
        setTyping(q.slice(0, qi))
        qi++
        timeoutRef.current = setTimeout(typeQuery, 35)
      } else {
        setIsTypingQ(false)
        setIsTypingR(true)
        setTimeout(() => {
          let ri = 0
          const typeResponse = () => {
            if (ri <= r.length) {
              setResponse(r.slice(0, ri))
              ri++
              timeoutRef.current = setTimeout(typeResponse, 18)
            } else {
              setIsTypingR(false)
            }
          }
          typeResponse()
        }, 600)
      }
    }
    typeQuery()
  }

  useEffect(() => {
    // Blinking cursor
    const interval = setInterval(() => setShowCursor(c => !c), 530)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Auto-start on scroll into view
    const el = sectionRef.current
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 60%',
      onEnter: () => runDemo(0),
    })
    return () => {
      trigger.kill()
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.demo-panel',
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.demo-panel',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="demo" className="demo-section section">
      <div className="grid-bg" />

      <div className="container">
        <div className="demo-header">
          <div className="tag">
            <span className="tag-dot" />
            Interactive Demo
          </div>
          <h2 className="text-display">
            Talk to<br />
            <span className="gradient-text">NEURAX</span>
          </h2>
          <p className="text-body" style={{ maxWidth: '440px', margin: '0 auto' }}>
            Experience the power of merged intelligence. See what NEURAX can do in real time.
          </p>
        </div>

        <div className="demo-panel glass-card">
          {/* Window chrome */}
          <div className="demo-chrome">
            <div className="demo-chrome-dots">
              <span style={{ background: '#FF5F57' }} />
              <span style={{ background: '#FFBD2E' }} />
              <span style={{ background: '#28C840' }} />
            </div>
            <span className="demo-chrome-label">NEURAX OS — Neural Interface v1.0</span>
            <div className="demo-status">
              <span className="demo-status-dot" />
              LIVE
            </div>
          </div>

          {/* Query selector */}
          <div className="demo-queries">
            {demoQueries.map((q, i) => (
              <button
                key={i}
                className={`demo-query-btn ${activeQuery === i ? 'demo-query-btn--active' : ''}`}
                onClick={() => {
                  clearTimeout(timeoutRef.current)
                  runDemo(i)
                }}
              >
                {q.query}
              </button>
            ))}
          </div>

          {/* Terminal */}
          <div className="demo-terminal">
            {/* Input */}
            <div className="demo-input-row">
              <span className="demo-prompt">
                <span className="demo-prompt-icon">▶</span>
                YOU
              </span>
              <span className="demo-input-text">
                {typing}
                {isTypingQ && <span className={`demo-cursor ${showCursor ? 'visible' : ''}`}>|</span>}
              </span>
            </div>

            {/* Response */}
            {response && (
              <div className="demo-response-row">
                <span className="demo-prompt demo-prompt--ai">
                  <span className="demo-prompt-icon">◈</span>
                  NEURAX
                </span>
                <span className="demo-response-text">
                  {response}
                  {isTypingR && <span className={`demo-cursor demo-cursor--cyan ${showCursor ? 'visible' : ''}`}>|</span>}
                </span>
              </div>
            )}

            {/* Processing indicator */}
            {isTypingR && response.length === 0 && (
              <div className="demo-processing">
                <div className="demo-proc-dot" />
                <div className="demo-proc-dot" />
                <div className="demo-proc-dot" />
                Processing through neural mesh...
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
