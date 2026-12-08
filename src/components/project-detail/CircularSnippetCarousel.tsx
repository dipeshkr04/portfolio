import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { ProjectSnippet } from '../../types/portfolio'

interface CircularSnippetCarouselProps {
  snippets: ProjectSnippet[]
}

const ROTATION_SPEED_RAD_PER_SEC = 0.18

export function CircularSnippetCarousel({ snippets }: CircularSnippetCarouselProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const reflectionRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const angleRef = useRef(0)
  const targetSnapOffsetRef = useRef<number | null>(null)
  const isFrontHoveredRef = useRef(false)
  const frontIndexRef = useRef(0)
  const scrollProgressRef = useRef(0)

  const [frontIndex, setFrontIndex] = useState(0)
  const [isFrontHovered, setIsFrontHovered] = useState(false)

  // Springs for interactive dip / raise & 3D tilt on the front image when hovered
  const rawDipY = useMotionValue(0)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawScale = useMotionValue(1)

  const springConfig = { stiffness: 240, damping: 22, mass: 0.6 }
  const dipY = useSpring(rawDipY, springConfig)
  const rotateX = useSpring(rawRotateX, springConfig)
  const rotateY = useSpring(rawRotateY, springConfig)
  const hoverScale = useSpring(rawScale, springConfig)

  useEffect(() => {
    const count = snippets.length
    if (count === 0) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let lastTime = performance.now()

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (targetSnapOffsetRef.current !== null) {
        const diff = targetSnapOffsetRef.current - angleRef.current
        if (Math.abs(diff) < 0.004) {
          angleRef.current = targetSnapOffsetRef.current
          targetSnapOffsetRef.current = null
        } else {
          angleRef.current += diff * Math.min(1, dt * 7)
        }
      } else if (!isFrontHoveredRef.current && !prefersReducedMotion) {
        angleRef.current += ROTATION_SPEED_RAD_PER_SEC * dt
      }

      // Transition smoothly from oblique top-down view (p=0) to front eye-level view (p=1) as user scrolls down
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const scrollableSpan = Math.min(220, Math.max(60, maxScroll * 0.85))
      const targetPitch = Math.min(1, Math.max(0, window.scrollY / scrollableSpan))
      scrollProgressRef.current += (targetPitch - scrollProgressRef.current) * Math.min(1, dt * 10)
      const p = prefersReducedMotion ? targetPitch : scrollProgressRef.current

      const stageWidth = stageRef.current?.clientWidth ?? 1000
      const radiusX = Math.min(500, Math.max(170, stageWidth * 0.42))

      // Positive verticalTilt places front cards lower (+y) and back cards higher (-y);
      // yBias lifts the whole carousel comfortably above the description bar below it.
      const verticalTilt = (1 - p) * 104 + p * 10
      const yBias = (1 - p) * -58 + p * -42
      const pitchDeg = (1 - p) * -10

      if (reflectionRef.current) {
        const reflY = verticalTilt + yBias + 135
        reflectionRef.current.style.transform = `translateY(${reflY.toFixed(1)}px)`
      }

      let bestIdx = 0
      let bestCos = -Infinity

      for (let i = 0; i < count; i += 1) {
        const theta = angleRef.current + (i * Math.PI * 2) / count
        const sinT = Math.sin(theta)
        const cosT = Math.cos(theta)

        if (cosT > bestCos) {
          bestCos = cosT
          bestIdx = i
        }

        const el = cardRefs.current[i]
        if (!el) continue

        // Smooth, gradual depth scaling so cards grow steadily without overlapping or lunging
        const depth = (cosT + 1) * 0.5
        const sizeCurve = Math.pow(depth, 2.55)

        const x = sinT * radiusX
        const y = cosT * verticalTilt + yBias
        const scale = 0.34 + sizeCurve * 0.88
        const orbitRotateY = -sinT * 26
        const cardRotateX = pitchDeg * (1 - depth * 0.35)

        const opacity = 0.46 + Math.pow(depth, 1.35) * 0.54
        const zIndex = Math.round(depth * 100)
        const blur = (1 - depth) * 0.45

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) perspective(1200px) rotateX(${cardRotateX.toFixed(2)}deg) rotateY(${orbitRotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(zIndex)
        el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : 'none'
      }

      if (bestIdx !== frontIndexRef.current) {
        frontIndexRef.current = bestIdx
        setFrontIndex(bestIdx)
      }

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [snippets.length])

  const resetFrontTilt = () => {
    rawDipY.set(0)
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawScale.set(1)
  }

  const handleFrontPointerEnter = () => {
    isFrontHoveredRef.current = true
    setIsFrontHovered(true)
    rawScale.set(1.03)
  }

  const handleFrontPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1

    rawDipY.set(ny * 18)
    rawRotateX.set(-ny * 12)
    rawRotateY.set(nx * 14)
    rawScale.set(1.035)
  }

  const handleFrontPointerLeave = () => {
    isFrontHoveredRef.current = false
    setIsFrontHovered(false)
    resetFrontTilt()
  }

  const bringSnippetToFront = (index: number) => {
    const count = snippets.length
    if (count === 0) return
    const desiredMod = -((index * Math.PI * 2) / count)
    const current = angleRef.current
    const twoPi = Math.PI * 2
    let delta = (desiredMod - current) % twoPi
    if (delta > Math.PI) delta -= twoPi
    if (delta < -Math.PI) delta += twoPi
    targetSnapOffsetRef.current = current + delta
  }

  const activeSnippet = snippets[frontIndex]

  return (
    <div className="carousel-stage-wrapper">
      <div ref={stageRef} className="carousel-stage">
        <div ref={reflectionRef} className="carousel-floor-reflection" aria-hidden="true" />

        {snippets.map((snippet, index) => {
          const isFront = index === frontIndex
          return (
            <div
              key={snippet.id}
              ref={(node) => {
                cardRefs.current[index] = node
              }}
              className={`carousel-orbit-slot ${isFront ? 'is-front' : ''}`}
            >
              <motion.div
                className={`carousel-snippet-card ${isFront ? 'is-front' : ''} ${
                  isFront && isFrontHovered ? 'is-hovered' : ''
                }`}
                style={
                  isFront
                    ? {
                        y: dipY,
                        rotateX,
                        rotateY,
                        scale: hoverScale,
                        transformPerspective: 900,
                      }
                    : undefined
                }
                onPointerEnter={isFront ? handleFrontPointerEnter : undefined}
                onPointerMove={isFront ? handleFrontPointerMove : undefined}
                onPointerLeave={isFront ? handleFrontPointerLeave : undefined}
                onClick={() => {
                  if (!isFront) {
                    bringSnippetToFront(index)
                  }
                }}
                role={!isFront ? 'button' : undefined}
                tabIndex={!isFront ? 0 : undefined}
                onKeyDown={
                  !isFront
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          bringSnippetToFront(index)
                        }
                      }
                    : undefined
                }
                aria-label={!isFront ? `Focus snippet: ${snippet.title}` : undefined}
              >
                <img src={snippet.src} alt={snippet.title} draggable={false} />
                <div className="carousel-snippet-gloss" aria-hidden="true" />
              </motion.div>
            </div>
          )
        })}
      </div>

      {/* Active Front Snippet Caption + Orbit Status */}
      {activeSnippet && (
        <div className="carousel-caption-bar">
          <div className="carousel-caption-text">
            <span className="carousel-caption-title">{activeSnippet.title}</span>
            <span className="carousel-caption-sub">{activeSnippet.caption}</span>
          </div>
          <div className="carousel-dots" role="tablist" aria-label="Project snippets">
            {snippets.map((snippet, idx) => (
              <button
                key={snippet.id}
                type="button"
                role="tab"
                aria-selected={idx === frontIndex}
                aria-label={`View ${snippet.title}`}
                className={`carousel-dot ${idx === frontIndex ? 'is-active' : ''}`}
                onClick={() => bringSnippetToFront(idx)}
              />
            ))}
          </div>
          <span className="carousel-status-pill">
            {isFrontHovered ? 'Rotation paused · Interactive tilt' : 'Orbiting · Hover front image'}
          </span>
        </div>
      )}
    </div>
  )
}
