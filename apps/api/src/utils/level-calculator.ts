/**
 * Level calculation utilities for exponential progression
 */

/**
 * Calculate XP required for a specific level using exponential curve
 * Curve design:
 * - Level 1-10: ~100 XP per level
 * - Level 11-25: ~200-500 XP per level
 * - Level 26-50: ~1000-3000 XP per level
 * - Level 51+: ~5000+ XP per level
 */
export function getXpForLevel(level: number): number {
  if (level <= 1) return 0
  
  if (level <= 10) {
    // Linear growth for early levels
    return (level - 1) * 100
  } else if (level <= 25) {
    // Moderate exponential growth
    const base = 1000 // XP for level 10
    const additional = Math.pow(level - 10, 1.5) * 50
    return Math.floor(base + additional)
  } else if (level <= 50) {
    // Steeper exponential growth
    const base = getXpForLevel(25)
    const additional = Math.pow(level - 25, 1.8) * 100
    return Math.floor(base + additional)
  } else {
    // Very steep growth for high levels
    const base = getXpForLevel(50)
    const additional = Math.pow(level - 50, 2) * 200
    return Math.floor(base + additional)
  }
}

/**
 * Calculate cumulative XP required to reach a level
 */
export function getCumulativeXpForLevel(level: number): number {
  let totalXp = 0
  for (let i = 1; i <= level; i++) {
    totalXp += getXpForLevel(i)
  }
  return totalXp
}

/**
 * Calculate level from total XP
 */
export function getLevelFromXp(totalXp: number): number {
  let level = 1
  let cumulativeXp = 0
  
  while (cumulativeXp <= totalXp) {
    level++
    cumulativeXp += getXpForLevel(level)
  }
  
  return level - 1
}

/**
 * Calculate XP needed for next level
 */
export function getXpForNextLevel(currentLevel: number, currentXp: number): number {
  const xpForNextLevel = getXpForLevel(currentLevel + 1)
  return xpForNextLevel - currentXp
}

/**
 * Calculate progress percentage to next level
 */
export function getLevelProgress(currentLevel: number, currentXp: number): number {
  const xpForNextLevel = getXpForLevel(currentLevel + 1)
  if (xpForNextLevel === 0) return 100
  return Math.min(100, (currentXp / xpForNextLevel) * 100)
}

/**
 * Calculate streak multiplier
 * - 1-6 days: 1.0x (no bonus)
 * - 7-13 days: 1.1x
 * - 14-29 days: 1.25x
 * - 30-59 days: 1.5x
 * - 60-89 days: 1.75x
 * - 90+ days: 2.0x
 */
export function getStreakMultiplier(currentStreak: number): number {
  if (currentStreak < 7) return 1.0
  if (currentStreak < 14) return 1.1
  if (currentStreak < 30) return 1.25
  if (currentStreak < 60) return 1.5
  if (currentStreak < 90) return 1.75
  return 2.0
}

/**
 * Calculate speed bonus for completing tasks quickly
 * Returns bonus XP based on days early
 */
export function getSpeedBonus(dueDate: Date | null, completedAt: Date): number {
  if (!dueDate) return 0
  
  const daysEarly = Math.floor((dueDate.getTime() - completedAt.getTime()) / (1000 * 60 * 60 * 24))
  
  if (daysEarly <= 0) return 0 // No bonus if late or on time
  if (daysEarly === 1) return 5
  if (daysEarly === 2) return 10
  if (daysEarly >= 3) return 15
  
  return 0
}

/**
 * Calculate category bonus
 * Different categories can give different bonuses
 */
export function getCategoryBonus(categoryName: string | null): number {
  const bonuses: Record<string, number> = {
    'Study/Education': 10,
    'Personal Development': 10,
    'Exercise/Sports': 5,
    'Work/Professional': 5,
  }
  
  return categoryName ? (bonuses[categoryName] || 0) : 0
}

/**
 * Calculate total XP with all multipliers and bonuses
 */
export function calculateTotalXp(
  baseXp: number,
  streakMultiplier: number,
  speedBonus: number,
  categoryBonus: number
): number {
  const bonusXp = speedBonus + categoryBonus
  const totalXp = Math.floor((baseXp + bonusXp) * streakMultiplier)
  return totalXp
}

/**
 * Calculate coins earned from XP
 * 1 coin per 10 XP earned
 */
export function calculateCoinsFromXp(xp: number): number {
  return Math.floor(xp / 10)
}
