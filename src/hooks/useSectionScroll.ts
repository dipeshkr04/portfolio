import { useCallback, useEffect, useRef } from 'react'
import { animate } from 'framer-motion'
import type { SectionId } from '../types/portfolio'

const SCROLL_TRANSITION_DURATION = 0.85
const SCROLL_COOLDOWN_MS = 320
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface UseSectionScrollOptions {
  enabled: boolean
}

export function useSectionScroll({ enabled }: UseSectionScrollOptions) {
  const isAnimatingRef = useRef(false)
  const cooldownUntilRef = useRef(0)
  const activeAnimationRef = useRef<{ stop: () => void } | null>(null)
  const touchStartYRef = useRef<number | null>(null)

  const scrollToY = useCallback((targetY: number) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    activeAnimationRef.current?.stop()

    if (prefersReducedMotion) {
      window.scrollTo(0, targetY)
      return
    }

    isAnimatingRef.current = true
    activeAnimationRef.current = animate(window.scrollY, targetY, {
      duration: SCROLL_TRANSITION_DURATION,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        window.scrollTo(0, latest)
      },
      onComplete: () => {
        isAnimatingRef.current = false
        cooldownUntilRef.current = performance.now() + SCROLL_COOLDOWN_MS
      },
      onStop: () => {
        isAnimatingRef.current = false
      },
    })
  }, [])

  const scrollToSection = useCallback(
    (sectionId: SectionId) => {
      const target = document.getElementById(sectionId)
      if (!target) return
      scrollToY(target.offsetTop)
    },
    [scrollToY],
  )

  useEffect(() => {
    if (!enabled) {
      activeAnimationRef.current?.stop()
      isAnimatingRef.current = false
      return
    }

    const handleDirectionalStep = (direction: 1 | -1): boolean => {
      const aboutEl = document.getElementById('about')
      const projectsEl = document.getElementById('projects')
      if (!aboutEl || !projectsEl) return false

      const y = window.scrollY
      const heroTop = 0
      const aboutTop = aboutEl.offsetTop
      const projectsTop = projectsEl.offsetTop
      const threshold = 28

      // Section 1 -> Section 2 in one scroll
      if (y < aboutTop - threshold) {
        if (direction > 0) {
          scrollToY(aboutTop)
          return true
        }
        return false
      }

      // Section 2 -> Section 3 (down) or Section 1 (up) in one scroll
      if (y >= aboutTop - threshold && y < projectsTop - threshold) {
        if (direction > 0) {
          scrollToY(projectsTop)
        } else {
          scrollToY(heroTop)
        }
        return true
      }

      // Section 3 top -> Section 2 in one scroll up; scrolling down reveals remaining projects & footer naturally
      if (direction < 0 && y <= projectsTop + threshold) {
        scrollToY(aboutTop)
        return true
      }

      return false
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 6) return

      const now = performance.now()
      if (isAnimatingRef.current || now < cooldownUntilRef.current) {
        // Prevent trackpad inertia from skipping multiple sections mid-transition
        const projectsEl = document.getElementById('projects')
        const inLowerProjects = projectsEl ? window.scrollY > projectsEl.offsetTop + 28 : false
        if (!inLowerProjects) {
          e.preventDefault()
        }
        return
      }

      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1
      const intercepted = handleDirectionalStep(direction)
      if (intercepted) {
        e.preventDefault()
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }
      if (e.key !== 'ArrowDown' && e.key !== 'PageDown' && e.key !== 'ArrowUp' && e.key !== 'PageUp') {
        return
      }

      const now = performance.now()
      if (isAnimatingRef.current || now < cooldownUntilRef.current) {
        e.preventDefault()
        return
      }

      const direction: 1 | -1 = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : -1
      const intercepted = handleDirectionalStep(direction)
      if (intercepted) {
        e.preventDefault()
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY
      }
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.changedTouches.length === 0) return
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY
      touchStartYRef.current = null

      if (Math.abs(deltaY) < 36) return
      const now = performance.now()
      if (isAnimatingRef.current || now < cooldownUntilRef.current) return

      const direction: 1 | -1 = deltaY > 0 ? 1 : -1
      handleDirectionalStep(direction)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      activeAnimationRef.current?.stop()
    }
  }, [enabled, scrollToY])

  return { scrollToSection }
}
