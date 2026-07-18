import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './LoadingScreen.css'

export default function LoadingScreen({ onComplete }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const percentRef = useRef(null)
  const logoRef = useRef(null)
  const taglineRef = useRef(null)
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animFrame
    let particles = []
    let progress = 0

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const cx = canvas.width / 2
    const cy = canvas.height / 2

    // Create particles that form an AI core sphere
    const numParticles = 200
    for (let i = 0; i < numParticles; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 80 + Math.random() * 60
      const speed = 0.002 + Math.random() * 0.004
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        targetX: cx + Math.cos(angle) * radius * Math.sin(i / numParticles * Math.PI),
        targetY: cy + Math.sin(angle) * radius * Math.sin(i / numParticles * Math.PI),
        size: 1 + Math.random() * 2,
        color: Math.random() > 0.5 ? '#38FDF8' : '#3B82F6',
        alpha: 0,
        angle,
        orbitRadius: radius,
        orbitSpeed: speed * (Math.random() > 0.5 ? 1 : -1),
        orbitAngle: angle,
        gathered: false,
      })
    }

    let startTime = Date.now()
    const duration = 3000

    const draw = () => {
      const elapsed = Date.now() - startTime
      progress = Math.min(elapsed / duration, 1)

      // Eased progress
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update percentage
      const displayPercent = Math.round(eased * 100)
      if (percentRef.current) {
        percentRef.current.textContent = displayPercent + '%'
      }
      setPercent(displayPercent)

      // Draw particles
      particles.forEach((p, i) => {
        const assembleProgress = Math.max(0, (eased - i / numParticles * 0.5) * 2)
        const clampedAssemble = Math.min(assembleProgress, 1)

        // Lerp toward target (sphere formation)
        p.x += (p.targetX - p.x) * clampedAssemble * 0.08
        p.y += (p.targetY - p.y) * clampedAssemble * 0.08

        // Orbit once gathered
        if (clampedAssemble > 0.6) {
          p.orbitAngle += p.orbitSpeed
          p.targetX = cx + Math.cos(p.orbitAngle) * p.orbitRadius
          p.targetY = cy + Math.sin(p.orbitAngle) * p.orbitRadius * 0.4
        }

        p.alpha = Math.min(clampedAssemble * 1.5, 1)

        ctx.save()
        ctx.globalAlpha = p.alpha * 0.9
        ctx.fillStyle = p.color
        ctx.shadowBlur = 8
        ctx.shadowColor = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      // Draw energy rings
      if (eased > 0.4) {
        const ringProgress = (eased - 0.4) / 0.6
        for (let r = 0; r < 3; r++) {
          const rp = Math.max(0, ringProgress - r * 0.15)
          ctx.save()
          ctx.globalAlpha = rp * 0.3
          ctx.strokeStyle = r === 0 ? '#38FDF8' : r === 1 ? '#3B82F6' : '#7C3AED'
          ctx.lineWidth = 1
          ctx.shadowBlur = 20
          ctx.shadowColor = ctx.strokeStyle
          ctx.beginPath()
          ctx.ellipse(cx, cy, 100 + r * 30, 40 + r * 12, 0, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }
      }

      // Core glow
      if (eased > 0.5) {
        const coreProgress = (eased - 0.5) / 0.5
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80)
        gradient.addColorStop(0, `rgba(56, 253, 248, ${coreProgress * 0.3})`)
        gradient.addColorStop(0.5, `rgba(59, 130, 246, ${coreProgress * 0.15})`)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      if (progress < 1) {
        animFrame = requestAnimationFrame(draw)
      } else {
        // Transition out
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.05,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete: () => {
            if (onComplete) onComplete()
          }
        })
      }
    }

    // Small delay before starting
    setTimeout(() => { animFrame = requestAnimationFrame(draw) }, 300)

    // Animate logo in
    gsap.fromTo(logoRef.current,
      { opacity: 0, y: 20, letterSpacing: '0.5em' },
      { opacity: 1, y: 0, letterSpacing: '0.25em', duration: 1.2, ease: 'power3.out', delay: 0.5 }
    )
    gsap.fromTo(taglineRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.9 }
    )

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame)
    }
  }, [onComplete])

  return (
    <div ref={containerRef} className="loading-screen">
      <canvas ref={canvasRef} className="loading-canvas" />
      <div className="loading-content">
        <div ref={logoRef} className="loading-logo">NEURAX</div>
        <div ref={taglineRef} className="loading-tagline">The Future of Human Intelligence</div>
        <div className="loading-bar-wrap">
          <div className="loading-bar">
            <div className="loading-bar-fill" style={{ width: `${percent}%` }} />
          </div>
          <span ref={percentRef} className="loading-percent">0%</span>
        </div>
        <div className="loading-status">
          {percent < 30 && 'Initializing Neural Core...'}
          {percent >= 30 && percent < 60 && 'Synchronizing AI Systems...'}
          {percent >= 60 && percent < 85 && 'Calibrating Human Interface...'}
          {percent >= 85 && 'Entering the Future...'}
        </div>
      </div>
      <div className="loading-scan-line" />
    </div>
  )
}
