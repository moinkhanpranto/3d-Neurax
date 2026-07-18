import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Testimonials.css'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: "NEURAX didn't just change how I work. It changed what I'm capable of thinking. I solved problems in a week that would have taken a decade.",
    author: 'Dr. Yuki Tanaka',
    role: 'Chief Scientist, Quantum Labs',
    avatar: '🧬',
    rating: 5,
    accent: '#38FDF8',
  },
  {
    quote: "I composed an entire album in one afternoon. NEURAX understood my creative vision before I even finished articulating it. It's not a tool — it's a collaborator.",
    author: 'Aria Voss',
    role: 'Composer & Artist',
    avatar: '🎵',
    rating: 5,
    accent: '#3B82F6',
  },
  {
    quote: "The moment NEURAX synced with my neural patterns, I felt my cognitive capacity multiply. It's the most profound technological experience of my lifetime.",
    author: 'Marcus Chen',
    role: 'CEO, NeuralTech Industries',
    avatar: '⚡',
    rating: 5,
    accent: '#7C3AED',
  },
  {
    quote: "NEURAX found a cure for a rare disease my team had been researching for 8 years. In 4 hours. I cannot overstate what this technology means for humanity.",
    author: 'Prof. Elena Kovacs',
    role: 'Medical Research Director, WHO',
    avatar: '🌐',
    rating: 5,
    accent: '#38FDF8',
  },
  {
    quote: "I wrote three novels simultaneously while running a company. NEURAX doesn't give you more hours — it makes you capable of more in every hour.",
    author: 'James Okafor',
    role: 'Entrepreneur & Author',
    avatar: '✦',
    rating: 5,
    accent: '#3B82F6',
  },
  {
    quote: "Our engineering team using NEURAX completed a 10-year infrastructure project in 6 months. The ROI is incalculable. This is the only competitive advantage that matters.",
    author: 'Sarah Kim',
    role: 'CTO, Global Infrastructure Corp',
    avatar: '🚀',
    rating: 5,
    accent: '#7C3AED',
  },
]

export default function Testimonials() {
  const sectionRef = useRef()
  const gridRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(gridRef.current.children,
        { opacity: 0, y: 60, scale: 0.92 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="testimonials section">
      <div className="grid-bg" style={{ opacity: 0.4 }} />

      <div className="container">
        <div className="testimonials-header">
          <div className="tag">
            <span className="tag-dot" />
            Testimonials
          </div>
          <h2 className="text-display">
            Voices from<br />
            <span className="gradient-text">The Future</span>
          </h2>
          <p className="text-body" style={{ maxWidth: '440px', margin: '0 auto' }}>
            NEURAX beta users have already changed the world. Here's what they have to say.
          </p>
        </div>

        <div ref={gridRef} className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.author} className="testimonial-card glass-card" data-cursor-hover>
              {/* Stars */}
              <div className="testimonial-stars">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="star" style={{ color: t.accent }}>★</span>
                ))}
              </div>

              <blockquote className="testimonial-quote">
                "{t.quote}"
              </blockquote>

              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ borderColor: t.accent, color: t.accent }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonial-name">{t.author}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
