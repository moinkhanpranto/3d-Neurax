import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Cursor.css'

export default function CustomCursor() {
  const cursorDotRef = useRef(null)
  const cursorRingRef = useRef(null)
  const trailsRef = useRef([])
  const mousePos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const isHovering = useRef(false)
  const rafRef = useRef(null)

  useEffect(() => {
    const dot = cursorDotRef.current
    const ring = cursorRingRef.current
    if (!dot || !ring) return

    const isMobile = window.innerWidth <= 1024
    if (isMobile) return

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      })
    }

    const lerp = (start, end, factor) => start + (end - start) * factor

    const animateRing = () => {
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.12)
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.12)
      gsap.set(ring, { x: ringPos.current.x, y: ringPos.current.y })
      rafRef.current = requestAnimationFrame(animateRing)
    }
    animateRing()

    const onMouseEnterLink = () => {
      isHovering.current = true
      gsap.to(ring, { scale: 2.2, opacity: 0.6, duration: 0.4, ease: 'power2.out' })
      gsap.to(dot, { scale: 0, duration: 0.3, ease: 'power2.out' })
    }

    const onMouseLeaveLink = () => {
      isHovering.current = false
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' })
      gsap.to(dot, { scale: 1, duration: 0.3, ease: 'power2.out' })
    }

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.8, duration: 0.15, ease: 'power2.out' })
    }
    const onMouseUp = () => {
      gsap.to(ring, { scale: isHovering.current ? 2.2 : 1, duration: 0.3, ease: 'power2.out' })
    }

    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 })
    }
    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    const linkSelector = 'a, button, [data-cursor-hover], input, textarea, select'
    const addLinkListeners = () => {
      const links = document.querySelectorAll(linkSelector)
      links.forEach(link => {
        link.addEventListener('mouseenter', onMouseEnterLink)
        link.addEventListener('mouseleave', onMouseLeaveLink)
      })
    }
    addLinkListeners()

    const observer = new MutationObserver(addLinkListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={cursorDotRef} className="cursor-dot" />
      <div ref={cursorRingRef} className="cursor-ring">
        <div className="cursor-ring-inner" />
      </div>
    </>
  )
}
