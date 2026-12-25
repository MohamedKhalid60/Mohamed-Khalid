import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let x = -100, y = -100, ringX = -100, ringY = -100
    let raf

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      dotRef.current.style.transform = `translate(${x}px, ${y}px)`
      glowRef.current.style.transform = `translate(${x}px, ${y}px)`

      const onPhoto = e.target.closest('.photo-wrap')
      const onLink = e.target.closest('a, button')
      ringRef.current.classList.toggle('cursor-photo', Boolean(onPhoto))
      ringRef.current.classList.toggle('cursor-link', Boolean(onLink && !onPhoto))
    }

    const animate = () => {
      ringX += (x - ringX) * 0.16
      ringY += (y - ringY) * 0.16
      ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}