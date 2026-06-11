'use client'

import { useEffect, useState } from 'react'
import { Confetti } from './confetti'

interface LevelUpModalProps {
  isOpen: boolean
  onClose: () => void
  rewards: {
    xpGained: number
    coinsGained: number
    leveledUp: boolean
    newLevel: number
    currentStreak: number
    streakMultiplier: number
    bonuses: { speed: number; category: number }
    attributes: Record<string, number>
    achievements?: Array<{
      key: string
      title: string
      description: string
      icon: string
      rarity: string
      rewardXp: number
      rewardCoins: number
      rewardTitle: string | null
    }>
  }
}

export function LevelUpModal({ isOpen, onClose, rewards }: LevelUpModalProps) {
  const [show, setShow] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShow(true)
      setTimeout(() => setShowDetails(true), 600)
    } else {
      setShow(false)
      setShowDetails(false)
    }
  }, [isOpen])

  if (!isOpen) return null

  const attrIcons: Record<string, string> = {
    strength: '💪',
    intelligence: '🧠',
    dexterity: '⚡',
    vitality: '❤️',
    luck: '🍀',
    charisma: '✨',
    wisdom: '📖',
  }

  const attrNames: Record<string, string> = {
    strength: 'Fuerza',
    intelligence: 'Inteligencia',
    dexterity: 'Destreza',
    vitality: 'Vitalidad',
    luck: 'Suerte',
    charisma: 'Carisma',
    wisdom: 'Sabiduría',
  }

  const gainedAttributes = Object.entries(rewards.attributes).filter(([, val]) => val > 0)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />

      {/* Enhanced Confetti for level up */}
      {rewards.leveledUp && <Confetti active={true} />}

      {/* Content */}
      <div
        className={`relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden transition-all duration-500 ${
          show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {rewards.leveledUp ? (
          <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 p-6 text-center text-white">
            <div className="text-6xl font-black animate-bounce-slow">🆙</div>
            <h2 className="text-3xl font-black mt-2 animate-pulse">¡LEVEL UP!</h2>
            <p className="text-xl mt-1 opacity-90">Nivel {rewards.newLevel}</p>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-6 text-center text-white">
            <div className="text-5xl">✅</div>
            <h2 className="text-2xl font-bold mt-2">¡Tarea Completada!</h2>
          </div>
        )}

        {/* Body */}
        <div className={`p-6 space-y-4 transition-all duration-500 ${showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {/* XP & Coins */}
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-3xl font-black text-green-600">+{rewards.xpGained}</div>
              <div className="text-sm text-muted-foreground">XP Ganados</div>
            </div>
            {rewards.coinsGained > 0 && (
              <div className="text-center">
                <div className="text-3xl font-black text-yellow-600">🪙 +{rewards.coinsGained}</div>
                <div className="text-sm text-muted-foreground">Monedas</div>
              </div>
            )}
          </div>

          {/* Multipliers */}
          {(rewards.streakMultiplier > 1 || rewards.bonuses.speed > 0 || rewards.bonuses.category > 0) && (
            <div className="bg-accent/50 rounded-lg p-3">
              <p className="text-xs font-semibold text-muted-foreground mb-2">BONIFICACIONES</p>
              <div className="flex gap-3 flex-wrap">
                {rewards.streakMultiplier > 1 && (
                  <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 rounded text-sm font-medium">
                    🔥 Racha x{rewards.streakMultiplier}
                  </span>
                )}
                {rewards.bonuses.speed > 0 && (
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 rounded text-sm font-medium">
                    ⚡ Velocidad +{rewards.bonuses.speed}
                  </span>
                )}
                {rewards.bonuses.category > 0 && (
                  <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 rounded text-sm font-medium">
                    📂 Categoría +{rewards.bonuses.category}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Streak Info */}
          {rewards.currentStreak > 1 && (
            <div className="text-center text-sm">
              <span className="text-orange-600 font-bold">🔥 {rewards.currentStreak} días de racha</span>
            </div>
          )}

          {/* Attribute Gains */}
          {gainedAttributes.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2">ATRIBUTOS GANADOS</p>
              <div className="flex gap-2 flex-wrap">
                {gainedAttributes.map(([attr, val]) => (
                  <span
                    key={attr}
                    className="px-3 py-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium"
                  >
                    {attrIcons[attr]} +{val} {attrNames[attr]}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Unlocked Achievements */}
          {rewards.achievements && rewards.achievements.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2">🏆 LOGROS DESBLOQUEADOS</p>
              <div className="space-y-2">
                {rewards.achievements.map((ach) => {
                  const rarityColor: Record<string, string> = {
                    COMMON: 'border-zinc-500 bg-zinc-100 dark:bg-zinc-800',
                    RARE: 'border-blue-500 bg-blue-50 dark:bg-blue-900/30',
                    EPIC: 'border-purple-500 bg-purple-50 dark:bg-purple-900/30',
                    LEGENDARY: 'border-amber-500 bg-amber-50 dark:bg-amber-900/30',
                  }
                  return (
                    <div
                      key={ach.key}
                      className={`flex items-center gap-3 p-3 rounded-lg border ${rarityColor[ach.rarity] || rarityColor.COMMON}`}
                    >
                      <span className="text-2xl">{ach.icon}</span>
                      <div className="flex-1">
                        <div className="font-bold text-sm">{ach.title}</div>
                        <div className="text-xs text-muted-foreground">{ach.description}</div>
                        <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                          {ach.rewardXp > 0 && <span>+{ach.rewardXp} XP</span>}
                          {ach.rewardCoins > 0 && <span>🪙 +{ach.rewardCoins}</span>}
                          {ach.rewardTitle && <span>🏅 {ach.rewardTitle}</span>}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full mt-4 py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:opacity-90 transition-opacity"
          >
            ¡Genial!
          </button>
        </div>
      </div>
    </div>
  )
}
