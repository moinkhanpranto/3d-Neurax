import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Footer.css'

const links = {
  Product: ['Features', 'Technology', 'AI Core', 'Timeline', 'Pricing'],
  Company: ['About', 'Careers', 'Press', 'Partners', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Ethics Charter', 'Security'],
}

const socials = [
  { name: 'X (Twitter)', icon: '✕', href: '#' },
  { name: 'LinkedIn', icon: 'in', href: '#' },
  { name: 'GitHub', icon: '⌥', href: '#' },
  { name: 'Discord', icon: '◈', href: '#' },
]

export default function Footer() {
  const logoRef = useRef()
  const particleCanvasRef = useRef()

  useEffect(() => {
    // Animated logo gradient
    gsap.to(logoRef.current, {
      backgroundPosition: '200% center',
      duration: 4,
      repeat: -1,
      ease: 'none',
    })

    // Particle canvas
    const canvas = particleCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let particles = []
    let animFrame

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.1 - Math.random() * 0.3,
        size: 0.5 + Math.random() * 1.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#3B82F6' : '#38FDF8',
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.alpha -= 0.001
        if (p.y < 0 || p.alpha <= 0) {
          p.x = Math.random() * canvas.width
          p.y = canvas.height
          p.alpha = Math.random() * 0.5 + 0.1
        }
        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.shadowBlur = 6
        ctx.shadowColor = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => cancelAnimationFrame(animFrame)
  }, [])

  return (
    <footer className="footer">
      <canvas ref={particleCanvasRef} className="footer-particles" />
      <div className="footer-top-line" />

      <div className="container">
        <div className="footer-inner">
          {/* Brand column */}
          <div className="footer-brand">
            <div ref={logoRef} className="footer-logo">NEURAX</div>
            <p className="footer-tagline">The Future of Human Intelligence</p>
            <p className="footer-desc">
              An AI Operating System that merges humans and artificial intelligence.
              Building the next chapter of human evolution.
            </p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a key={s.name} href={s.href} className="footer-social" aria-label={s.name} data-cursor-hover>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="footer-col">
              <h4 className="footer-col-title">{category}</h4>
              <ul className="footer-col-links">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="footer-link" data-cursor-hover>{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span className="footer-copyright">
            © 2027 NEURAX Inc. All rights reserved.
          </span>
          <div className="footer-bottom-right">
            <span className="footer-status">
              <span className="footer-status-dot" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
