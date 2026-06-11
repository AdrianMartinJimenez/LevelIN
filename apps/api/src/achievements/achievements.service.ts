import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { AchievementDetectorService } from './achievement-detector.service'

@Injectable()
export class AchievementsService {
  constructor(
    private prisma: PrismaService,
    private achievementDetector: AchievementDetectorService,
  ) {}

  /**
   * Get all achievements with user progress
   */
  async getUserAchievements(userId: string) {
    const achievements = await this.prisma.achievement.findMany({
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
      include: {
        userAchievements: {
          where: { userId },
        },
      },
    })

    return achievements.map((achievement) => {
      const userAchievement = achievement.userAchievements[0] || null
      const isUnlocked = userAchievement?.isCompleted ?? false

      return {
        id: achievement.id,
        key: achievement.key,
        title: isUnlocked || !achievement.isSecret ? achievement.title : '???',
        description: isUnlocked || !achievement.isSecret ? achievement.description : 'Logro secreto',
        icon: isUnlocked || !achievement.isSecret ? achievement.icon : '❓',
        category: achievement.category,
        rarity: achievement.rarity,
        isSecret: achievement.isSecret,
        tier: achievement.tier,
        conditionValue: achievement.conditionValue,
        rewardXp: achievement.rewardXp,
        rewardCoins: achievement.rewardCoins,
        rewardTitle: achievement.rewardTitle,
        // User progress
        progress: userAchievement?.progress ?? 0,
        isCompleted: isUnlocked,
        completedAt: userAchievement?.completedAt ?? null,
        isFavorite: userAchievement?.isFavorite ?? false,
      }
    })
  }

  /**
   * Toggle favorite status for an achievement
   */
  async toggleFavorite(userId: string, achievementKey: string) {
    const achievement = await this.prisma.achievement.findUnique({
      where: { key: achievementKey },
    })

    if (!achievement) {
      return null
    }

    const existing = await this.prisma.userAchievement.findUnique({
      where: {
        userId_achievementId: {
          userId,
          achievementId: achievement.id,
        },
      },
    })

    if (!existing) {
      // Create UserAchievement with favorite
      return this.prisma.userAchievement.create({
        data: {
          userId,
          achievementId: achievement.id,
          isFavorite: true,
        },
      })
    }

    return this.prisma.userAchievement.update({
      where: { id: existing.id },
      data: { isFavorite: !existing.isFavorite },
    })
  }

  /**
   * Get summary stats
   */
  async getAchievementStats(userId: string) {
    const total = await this.prisma.achievement.count()
    const unlocked = await this.prisma.userAchievement.count({
      where: { userId, isCompleted: true },
    })

    const byCategory = await this.prisma.achievement.groupBy({
      by: ['category'],
      _count: true,
    })

    const unlockedByCategory = await this.prisma.userAchievement.findMany({
      where: { userId, isCompleted: true },
      include: { achievement: { select: { category: true } } },
    })

    const categoryCounts: Record<string, { total: number; unlocked: number }> = {}
    for (const cat of byCategory) {
      categoryCounts[cat.category] = { total: cat._count, unlocked: 0 }
    }
    for (const ua of unlockedByCategory) {
      const cat = ua.achievement.category
      if (categoryCounts[cat]) {
        categoryCounts[cat].unlocked++
      }
    }

    return {
      total,
      unlocked,
      percentage: total > 0 ? Math.round((unlocked / total) * 100) : 0,
      byCategory: categoryCounts,
    }
  }

  /**
   * Check and unlock achievements after a task completion.
   * Now delegates to AchievementDetectorService.
   */
  async checkAndUnlock(
    userId: string,
    context: {
      totalTasksCompleted?: number
      currentStreak?: number
      longestStreak?: number
      level?: number
      completedAt?: Date
      taskDifficulty?: string
      timeSpentMin?: number | null
      categoriesWithTasks?: number
    },
  ) {
    // Use the new detector service
    const unlocked = await this.achievementDetector.checkTaskAchievements(userId, {
      difficulty: context.taskDifficulty,
      completedAt: context.completedAt,
    })

    // Format response for tasks.service
    return unlocked
      .filter((a) => a.isNewlyUnlocked)
      .map((a) => ({
        key: a.achievement.key,
        title: a.achievement.title,
        description: a.achievement.description,
        icon: a.achievement.icon,
        rarity: a.achievement.rarity,
        rewardXp: a.achievement.rewardXp,
        rewardCoins: a.achievement.rewardCoins,
        rewardTitle: a.achievement.rewardTitle,
      }))
  }
}

  /**
   * Get all achievements with user progress
   */
  async getUserAchievements(userId: string) {
    const achievements = await this.prisma.achievement.findMany({
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
      include: {
        userAchievements: {
          where: { userId },
        },
      },
    })

    return achievements.map((achievement) => {
      const userAchievement = achievement.userAchievements[0] || null
      const isUnlocked = userAchievement?.isCompleted ?? false

      return {
        id: achievement.id,
        key: achievement.key,
        title: isUnlocked || !achievement.isSecret ? achievement.title : '???',
        description: isUnlocked || !achievement.isSecret ? achievement.description : 'Logro secreto',
        icon: isUnlocked || !achievement.isSecret ? achievement.icon : '❓',
        category: achievement.category,
        rarity: achievement.rarity,
        isSecret: achievement.isSecret,
        tier: achievement.tier,
        conditionValue: achievement.conditionValue,
        rewardXp: achievement.rewardXp,
        rewardCoins: achievement.rewardCoins,
        rewardTitle: achievement.rewardTitle,
        // User progress
        progress: userAchievement?.progress ?? 0,
        isCompleted: isUnlocked,
        completedAt: userAchievement?.completedAt ?? null,
        isFavorite: userAchievement?.isFavorite ?? false,
      }
    })
  }

  /**
   * Toggle favorite status for an achievement
   */
  async toggleFavorite(userId: string, achievementKey: string) {
    const achievement = await this.prisma.achievement.findUnique({
      where: { key: achievementKey },
    })

    if (!achievement) {
      return null
    }

    const existing = await this.prisma.userAchievement.findUnique({
      where: {
        userId_achievementId: {
          userId,
          achievementId: achievement.id,
        },
      },
    })

    if (!existing) {
      // Create UserAchievement with favorite
      return this.prisma.userAchievement.create({
        data: {
          userId,
          achievementId: achievement.id,
          isFavorite: true,
        },
      })
    }

    return this.prisma.userAchievement.update({
      where: { id: existing.id },
      data: { isFavorite: !existing.isFavorite },
    })
  }

  /**
   * Get summary stats
   */
  async getAchievementStats(userId: string) {
    const total = await this.prisma.achievement.count()
    const unlocked = await this.prisma.userAchievement.count({
      where: { userId, isCompleted: true },
    })

    const byCategory = await this.prisma.achievement.groupBy({
      by: ['category'],
      _count: true,
    })

    const unlockedByCategory = await this.prisma.userAchievement.findMany({
      where: { userId, isCompleted: true },
      include: { achievement: { select: { category: true } } },
    })

    const categoryCounts: Record<string, { total: number; unlocked: number }> = {}
    for (const cat of byCategory) {
      categoryCounts[cat.category] = { total: cat._count, unlocked: 0 }
    }
    for (const ua of unlockedByCategory) {
      const cat = ua.achievement.category
      if (categoryCounts[cat]) {
        categoryCounts[cat].unlocked++
      }
    }

    return {
      total,
      unlocked,
      percentage: total > 0 ? Math.round((unlocked / total) * 100) : 0,
      byCategory: categoryCounts,
    }
  }

  /**
   * Check and unlock achievements after a task completion or level change.
   * Returns newly unlocked achievements.
   */
  async checkAndUnlock(
    userId: string,
    context: {
      totalTasksCompleted: number
      currentStreak: number
      longestStreak: number
      level: number
      completedAt?: Date
      taskDifficulty?: string
      timeSpentMin?: number | null
      categoriesWithTasks?: number
    },
  ) {
    const allAchievements = await this.prisma.achievement.findMany()
    const userAchievements = await this.prisma.userAchievement.findMany({
      where: { userId },
    })

    const completedKeys = new Set(
      userAchievements.filter((ua) => ua.isCompleted).map((ua) => ua.achievementId),
    )

    const newlyUnlocked: Array<{
      key: string
      title: string
      description: string
      icon: string
      rarity: string
      rewardXp: number
      rewardCoins: number
      rewardTitle: string | null
    }> = []

    for (const achievement of allAchievements) {
      if (completedKeys.has(achievement.id)) continue

      let currentProgress = 0
      let conditionMet = false

      switch (achievement.conditionType) {
        case 'TASKS_COMPLETED':
          currentProgress = context.totalTasksCompleted
          conditionMet = currentProgress >= achievement.conditionValue
          break

        case 'LEVEL_REACHED':
          currentProgress = context.level
          conditionMet = currentProgress >= achievement.conditionValue
          break

        case 'STREAK_DAYS':
          currentProgress = Math.max(context.currentStreak, context.longestStreak)
          conditionMet = currentProgress >= achievement.conditionValue
          break

        case 'HARD_TASKS_COMPLETED': {
          if (context.taskDifficulty === 'HARD') {
            const hardTasks = await this.prisma.task.count({
              where: { userId, status: 'COMPLETED', difficulty: 'HARD' },
            })
            currentProgress = hardTasks
            conditionMet = currentProgress >= achievement.conditionValue
          }
          break
        }

        case 'EARLY_TASKS': {
          if (context.completedAt) {
            const hour = context.completedAt.getHours()
            if (hour < 7) {
              const earlyTasks = await this.prisma.task.count({
                where: {
                  userId,
                  status: 'COMPLETED',
                  completedAt: { not: null },
                },
              })
              // Approximate: count all completed tasks (would need time filtering in production)
              currentProgress = Math.min(earlyTasks, achievement.conditionValue)
            }
          }
          break
        }

        case 'LATE_TASKS': {
          if (context.completedAt) {
            const hour = context.completedAt.getHours()
            if (hour >= 22) {
              const lateTasks = await this.prisma.task.count({
                where: {
                  userId,
                  status: 'COMPLETED',
                  completedAt: { not: null },
                },
              })
              currentProgress = Math.min(lateTasks, achievement.conditionValue)
            }
          }
          break
        }

        case 'SPEED_TASK': {
          if (
            context.taskDifficulty === 'HARD' &&
            context.timeSpentMin != null &&
            context.timeSpentMin <= 30
          ) {
            currentProgress = 1
            conditionMet = true
          }
          break
        }

        case 'ALL_CATEGORIES': {
          currentProgress = context.categoriesWithTasks ?? 0
          conditionMet = currentProgress >= achievement.conditionValue
          break
        }

        case 'MIDNIGHT_TASK': {
          if (context.completedAt) {
            const hour = context.completedAt.getHours()
            const min = context.completedAt.getMinutes()
            if (hour === 0 && min < 5) {
              currentProgress = 1
              conditionMet = true
            }
          }
          break
        }

        case 'PALINDROME_DATE': {
          if (context.completedAt) {
            const dateStr = context.completedAt
              .toISOString()
              .slice(0, 10)
              .replace(/-/g, '')
            const reversed = dateStr.split('').reverse().join('')
            if (dateStr === reversed) {
              currentProgress = 1
              conditionMet = true
            }
          }
          break
        }

        default:
          break
      }

      // Update or create UserAchievement progress
      const existingUA = userAchievements.find(
        (ua) => ua.achievementId === achievement.id,
      )

      if (conditionMet) {
        // Unlock the achievement
        if (existingUA) {
          await this.prisma.userAchievement.update({
            where: { id: existingUA.id },
            data: {
              progress: currentProgress,
              isCompleted: true,
              completedAt: new Date(),
            },
          })
        } else {
          await this.prisma.userAchievement.create({
            data: {
              userId,
              achievementId: achievement.id,
              progress: currentProgress,
              isCompleted: true,
              completedAt: new Date(),
            },
          })
        }

        // Grant rewards
        await this.prisma.user.update({
          where: { id: userId },
          data: {
            xp: { increment: achievement.rewardXp },
            totalXp: { increment: achievement.rewardXp },
            coins: { increment: achievement.rewardCoins },
          },
        })

        // Log points history for achievement
        const user = await this.prisma.user.findUnique({
          where: { id: userId },
          select: { level: true },
        })

        await this.prisma.pointsHistory.create({
          data: {
            userId,
            xpGained: achievement.rewardXp,
            coinsGained: achievement.rewardCoins,
            source: 'ACHIEVEMENT',
            sourceId: achievement.id,
            levelBefore: user?.level ?? 1,
            levelAfter: user?.level ?? 1,
            description: `Achievement unlocked: ${achievement.title}`,
          },
        })

        newlyUnlocked.push({
          key: achievement.key,
          title: achievement.title,
          description: achievement.description,
          icon: achievement.icon,
          rarity: achievement.rarity,
          rewardXp: achievement.rewardXp,
          rewardCoins: achievement.rewardCoins,
          rewardTitle: achievement.rewardTitle,
        })
      } else if (currentProgress > 0) {
        // Update progress
        if (existingUA) {
          await this.prisma.userAchievement.update({
            where: { id: existingUA.id },
            data: { progress: currentProgress },
          })
        } else {
          await this.prisma.userAchievement.create({
            data: {
              userId,
              achievementId: achievement.id,
              progress: currentProgress,
            },
          })
        }
      }
    }

    return newlyUnlocked
  }
}
