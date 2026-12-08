import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../../../lib/motion'
import type { Achievement } from '../../../types/portfolio'
import ImageTrail from './ImageTrail'

interface AchievementsPanelProps {
  achievements: Achievement[]
}

function KineticTitle({ text, rollTick }: { text: string; rollTick: number }) {
  const words = text.split(' ')
  const wordOffsets = words.map((word, idx) => ({
    word,
    startIdx: words.slice(0, idx).reduce((acc, w) => acc + w.length + 1, 0),
  }))

  return (
    <span className="achievement-title-wrap" aria-label={text}>
      {wordOffsets.map(({ word, startIdx }, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className="achievement-title-word" aria-hidden="true">
          {Array.from(word).map((ch, idx) => {
            const globalIdx = startIdx + idx
            return (
              <span key={`${globalIdx}`} className="achievement-char-mask">
                <motion.span
                  key={`${rollTick}-${globalIdx}`}
                  className="achievement-char"
                  initial={rollTick > 0 ? { y: '108%' } : false}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(globalIdx * 0.014, 0.24),
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            )
          })}
          {wordIdx < wordOffsets.length - 1 ? <span className="achievement-char-space">&nbsp;</span> : null}
        </span>
      ))}
    </span>
  )
}

export function AchievementsPanel({ achievements }: AchievementsPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [rollTicks, setRollTicks] = useState<number[]>(() => achievements.map(() => 0))

  useEffect(() => {
    for (const item of achievements) {
      for (const src of item.images) {
        const preload = new Image()
        preload.src = src
      }
    }
  }, [achievements])

  const activateIndex = useCallback((index: number) => {
    setActiveIndex((prev) => {
      if (prev !== index) {
        setRollTicks((ticks) => ticks.map((val, idx) => (idx === index ? val + 1 : val)))
      }
      return index
    })
  }, [])

  const activeAchievement = achievements[activeIndex] ?? achievements[0]

  return (
    <div className="achievements-panel" aria-label="Key Achievements">
      <ImageTrail items={activeAchievement?.images ?? []} className="achievements-trail-stage">
        <div className="achievements-list">
          {achievements.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                className={`achievement-row ${isActive ? 'is-active' : ''}`}
                onPointerEnter={() => activateIndex(idx)}
                onFocus={() => activateIndex(idx)}
                onClick={() => activateIndex(idx)}
              >
                {isActive ? (
                  <motion.span
                    layoutId="achievement-active-bar"
                    className="achievement-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}

                <span className="achievement-index">{item.indexLabel}</span>

                <span className="achievement-main">
                  <KineticTitle text={item.title} rollTick={rollTicks[idx] ?? 0} />
                </span>

                <span className="achievement-meta">
                  <span className="achievement-desc">{item.description}</span>
                  <span className="achievement-tags">{item.tags.join(', ')}</span>
                </span>

                <span className="achievement-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            )
          })}
        </div>
      </ImageTrail>
    </div>
  )
}
