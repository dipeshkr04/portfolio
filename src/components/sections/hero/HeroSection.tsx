import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { PROFILE_DATA } from '../../../data/profile'
import { EASE_OUT_EXPO } from '../../../lib/motion'
import Particles from './Particles'

/** Keyframes [elapsedMs, intensity]: on 0.5s -> flicker -> on 0.2s -> flicker -> on 0.5s -> flicker -> steady */
const BULB_FLICKER_KEYFRAMES: readonly [number, number][] = [
  [0, 0.0],
  [40, 0.85],
  [540, 0.88],
  [590, 0.06],
  [690, 0.06],
  [730, 0.9],
  [930, 0.88],
  [975, 0.05],
  [1075, 0.05],
  [1115, 0.92],
  [1615, 0.94],
  [1660, 0.12],
  [1750, 0.1],
  [1810, 1.0],
]

function sampleFlickerIntensity(elapsedMs: number): { value: number; done: boolean } {
  const last = BULB_FLICKER_KEYFRAMES[BULB_FLICKER_KEYFRAMES.length - 1]
  if (elapsedMs >= last[0]) {
    return { value: last[1], done: true }
  }

  for (let i = 1; i < BULB_FLICKER_KEYFRAMES.length; i += 1) {
    const [t1, v1] = BULB_FLICKER_KEYFRAMES[i]
    if (elapsedMs <= t1) {
      const [t0, v0] = BULB_FLICKER_KEYFRAMES[i - 1]
      const ratio = (elapsedMs - t0) / Math.max(1, t1 - t0)
      return { value: v0 + (v1 - v0) * ratio, done: false }
    }
  }

  return { value: 1.0, done: true }
}

interface HeroContentBlockProps {
  isIlluminatedLayer?: boolean
}

function HeroContentBlock({ isIlluminatedLayer = false }: HeroContentBlockProps) {
  const { hero } = PROFILE_DATA

  return (
    <div className={`hero-copy ${isIlluminatedLayer ? 'is-illuminated' : 'is-shadow'}`}>
      <span className="hero-eyebrow">{hero.eyebrow}</span>
      <h1 className="hero-headline">{hero.headline}</h1>
      <blockquote className="hero-quote">{hero.quote}</blockquote>
      <div className="hero-intentions">
        {hero.intentionLines.map((line) => (
          <p key={line} className="hero-intention-line">
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const sourceRef = useRef<HTMLDivElement | null>(null)
  const coneLightRef = useRef<HTMLDivElement | null>(null)
  const torchGlowRef = useRef<HTMLDivElement | null>(null)
  const revealedLayerRef = useRef<HTMLDivElement | null>(null)

  const [lightsOn, setLightsOn] = useState(false)
  const [cursorActive, setCursorActive] = useState(false)

  // Viewport client coordinates for pixel-accurate alignment across layers
  const pointerClient = useRef({ x: -9999, y: -9999 })
  const smoothClient = useRef({ x: -9999, y: -9999 })

  const lightIntensityRef = useRef(0)
  const flickerStartRef = useRef<number | null>(null)
  const lightsOnRef = useRef(false)

  const updateLighting = useCallback((clientX: number, clientY: number, active: boolean, intensity: number) => {
    const sectionEl = sectionRef.current
    const glowEl = torchGlowRef.current
    const layerEl = revealedLayerRef.current
    const coneEl = coneLightRef.current
    const sourceEl = sourceRef.current

    if (!sectionEl) return
    const sectionRect = sectionEl.getBoundingClientRect()

    if (glowEl) {
      const gx = clientX - sectionRect.left
      const gy = clientY - sectionRect.top
      glowEl.style.background = active
        ? `radial-gradient(circle 205px at ${gx.toFixed(1)}px ${gy.toFixed(1)}px, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.03) 45%, transparent 78%)`
        : 'none'
    }

    if (coneEl) {
      coneEl.style.opacity = intensity.toFixed(3)
    }

    if (sourceEl) {
      sourceEl.style.opacity = intensity.toFixed(3)
    }

    if (layerEl) {
      const layerRect = layerEl.getBoundingClientRect()
      const tx = clientX - layerRect.left
      const ty = clientY - layerRect.top

      const torchMask = `radial-gradient(circle 195px at ${tx.toFixed(1)}px ${ty.toFixed(1)}px, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.45) 45%, rgba(255, 255, 255, 0.08) 76%, transparent 100%)`

      let billboardMask = ''
      if (intensity > 0.01 && sourceEl) {
        const srcRect = sourceEl.getBoundingClientRect()
        const srcX = srcRect.left + srcRect.width * 0.5 - layerRect.left
        // Place virtual cone apex slightly above the physical bulb so the beam starts as a trapezoid
        const apexY = srcRect.top + srcRect.height * 0.5 - layerRect.top - 110

        const conePeak = Math.min(1, intensity).toFixed(3)
        const coneMid = (0.7 * intensity).toFixed(3)
        const coneEdge = (0.2 * intensity).toFixed(3)

        billboardMask = `conic-gradient(from 0deg at ${srcX.toFixed(1)}px ${apexY.toFixed(1)}px, transparent 0deg, transparent 124deg, rgba(255, 255, 255, ${coneEdge}) 142deg, rgba(255, 255, 255, ${coneMid}) 160deg, rgba(255, 255, 255, ${conePeak}) 180deg, rgba(255, 255, 255, ${coneMid}) 200deg, rgba(255, 255, 255, ${coneEdge}) 218deg, transparent 236deg)`
      }

      let combinedMask = 'radial-gradient(circle 0px at -100px -100px, transparent, transparent)'
      if (billboardMask && active) {
        combinedMask = `${billboardMask}, ${torchMask}`
      } else if (billboardMask) {
        combinedMask = billboardMask
      } else if (active) {
        combinedMask = torchMask
      }

      layerEl.style.maskImage = combinedMask
      layerEl.style.webkitMaskImage = combinedMask
    }
  }, [])

  useEffect(() => {
    lightsOnRef.current = lightsOn
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (lightsOn) {
      if (prefersReducedMotion) {
        lightIntensityRef.current = 1
        flickerStartRef.current = null
      } else {
        flickerStartRef.current = performance.now()
      }
    } else {
      flickerStartRef.current = null
      lightIntensityRef.current = 0
    }
  }, [lightsOn])

  useEffect(() => {
    let rafId = 0

    const tick = (now: number) => {
      const target = pointerClient.current
      const current = smoothClient.current

      if (current.x < -5000 && target.x > -5000) {
        current.x = target.x
        current.y = target.y
      } else {
        current.x += (target.x - current.x) * 0.24
        current.y += (target.y - current.y) * 0.24
      }

      if (lightsOnRef.current && flickerStartRef.current !== null) {
        const { value, done } = sampleFlickerIntensity(now - flickerStartRef.current)
        lightIntensityRef.current = value
        if (done) {
          flickerStartRef.current = null
        }
      }

      updateLighting(current.x, current.y, cursorActive, lightIntensityRef.current)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [cursorActive, updateLighting])

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    pointerClient.current = {
      x: e.clientX,
      y: e.clientY,
    }
    if (!cursorActive) {
      setCursorActive(true)
    }
  }

  const handlePointerLeave = () => {
    setCursorActive(false)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Monochrome Particle Snow Background (clickBurst disabled) */}
      <div className="hero-particles-bg" aria-hidden="true">
        <Particles
          particleCount={240}
          particleSpread={10}
          speed={0.08}
          particleColors={['#ffffff', '#d4d4d8', '#71717a']}
          moveParticlesOnHover
          particleHoverFactor={0.65}
          alphaParticles
          particleBaseSize={95}
          sizeRandomness={1.2}
          cameraDistance={20}
          disableRotation
          drift="down"
          driftSpeed={0.95}
          glow={lightsOn ? 0.55 : 0.25}
          twinkle={0.25}
          depthOfField={0.25}
          hoverEffect="repel"
          hoverRadius={150}
          clickBurst={false}
          opacity={lightsOn ? 0.92 : 0.68}
        />
      </div>

      {/* Centered Overhead Light Source & Downward Widening Cone */}
      <div ref={sourceRef} className="hero-light-source" aria-hidden="true" />
      <div ref={coneLightRef} className="hero-billboard-light" aria-hidden="true" />

      {/* Dim Cursor Torch Ambient Glow */}
      <div ref={torchGlowRef} className="hero-torch-glow" aria-hidden="true" />

      {/* Top-right Lights : Off / On Toggle just below navbar */}
      <div className="hero-controls">
        <button
          type="button"
          className={`lights-toggle-btn ${lightsOn ? 'is-on' : ''}`}
          aria-pressed={lightsOn}
          onClick={() => setLightsOn((prev) => !prev)}
        >
          <span className="lights-indicator" aria-hidden="true" />
          <span>Lights : {lightsOn ? 'On' : 'Off'}</span>
        </button>
      </div>

      {/* Dual-layer Text Stage: Dim Dark Base + Masked Torch/Billboard Layer */}
      <motion.div
        className="hero-stage"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <div className="hero-layer-base">
          <HeroContentBlock />
        </div>

        <div ref={revealedLayerRef} className="hero-layer-revealed" aria-hidden="true">
          <HeroContentBlock isIlluminatedLayer />
        </div>
      </motion.div>

      <div className="hero-hint" aria-hidden="true">
        <span>
          {lightsOn
            ? 'Overhead source illuminated · Outer edges dim naturally'
            : 'Move cursor to reveal in the dark · or switch Lights : On'}
        </span>
      </div>
    </section>
  )
}
