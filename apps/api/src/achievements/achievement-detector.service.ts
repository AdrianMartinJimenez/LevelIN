import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { AchievementCategory } from '@prisma/client'

interface UnlockedAchievement {
  achievement: any
  isNewlyUnlocked: boolean
}

@Injectable()
export class AchievementDetectorService {
  constructor(private prisma: PrismaService) {}

  /**
   * Check and unlock achievements for a user after completing a task
   */
  async checkTaskAchievements(
    userId: string,
    taskData: { difficulty?: string; completedAt?: Date },
  ): Promise<UnlockedAchievement[]> {
    const unlocked: UnlockedAchievement[] = []

    // Get user current stats
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        level: true,
        totalTasksCompleted: true,
        currentStreak: true,
      },
    })

    if (!user) return unlocked

    // Check FIRST_TASK achievement
    if (user.totalTasksCompleted === 1) {
      const result = await this.unlockAchievement(userId, 'FIRST_TASK')
      if (result) unlocked.push(result)
    }

    // Check task count achievements
    const taskCountKeys = ['TASKS_10', 'TASKS_50', 'TASKS_100', 'TASKS_500']
    for (const key of taskCountKeys) {
      const result = await this.checkAndUnlock(
        userId,
        key,
        user.totalTasksCompleted,
      )
      if (result) unlocked.push(result)
    }

    // Check hard tasks
    if (taskData.difficulty === 'HARD') {
      const hardTasksCount = await this.prisma.task.count({
        where: {
          userId,
          difficulty: 'HARD',
          status: 'COMPLETED',
        },
      })

      const result = await this.checkAndUnlock(
        userId,
        'HARD_TASKS_10',
        hardTasksCount,
      )
      if (result) unlocked.push(result)
    }

    // Check level achievements
    const levelKeys = ['LEVEL_5', 'LEVEL_10', 'LEVEL_25', 'LEVEL_50', 'LEVEL_100']
    for (const key of levelKeys) {
      const result = await this.checkAndUnlock(userId, key, user.level)
      if (result) unlocked.push(result)
    }

    // Check streak achievements
    const streakKeys = ['STREAK_7', 'STREAK_30', 'STREAK_100', 'STREAK_365']
    for (const key of streakKeys) {
      const result = await this.checkAndUnlock(
        userId,
        key,
        user.currentStreak,
      )
      if (result) unlocked.push(result)
    }

    // Check special achievements
    if (taskData.completedAt) {
      const hour = taskData.completedAt.getHours()

      // Early bird (before 7 AM)
      if (hour < 7) {
        const earlyTasksCount = await this.prisma.task.count({
          where: {
            userId,
            status: 'COMPLETED',
            completedAt: {
              not: null,
            },
          },
        })

        // Filter to count only tasks completed before 7 AM
        const earlyTasks = await this.prisma.task.findMany({
          where: {
            userId,
            status: 'COMPLETED',
            completedAt: { not: null },
          },
          select: { completedAt: true },
        })

        const earlyCount = earlyTasks.filter(
          (t) => t.completedAt && t.completedAt.getHours() < 7,
        ).length

        const result = await this.checkAndUnlock(userId, 'EARLY_BIRD', earlyCount)
        if (result) unlocked.push(result)
      }

      // Night owl (after 10 PM)
      if (hour >= 22) {
        const lateTasks = await this.prisma.task.findMany({
          where: {
            userId,
            status: 'COMPLETED',
            completedAt: { not: null },
          },
          select: { completedAt: true },
        })

        const lateCount = lateTasks.filter(
          (t) => t.completedAt && t.completedAt.getHours() >= 22,
        ).length

        const result = await this.checkAndUnlock(userId, 'NIGHT_OWL', lateCount)
        if (result) unlocked.push(result)
      }

      // Midnight task (secret achievement)
      if (hour === 0) {
        const result = await this.unlockAchievement(userId, 'SECRET_MIDNIGHT')
        if (result) unlocked.push(result)
      }
    }

    // Check all categories achievement
    const completedCategories = await this.prisma.task.groupBy({
      by: ['categoryId'],
      where: {
        userId,
        status: 'COMPLETED',
        categoryId: { not: null },
      },
    })

    if (completedCategories.length >= 9) {
      // All 9 system categories
      const result = await this.unlockAchievement(userId, 'ALL_CATEGORIES')
      if (result) unlocked.push(result)
    }

    return unlocked
  }

  /**
   * Check and unlock an achievement based on current value vs condition
   */
  private async checkAndUnlock(
    userId: string,
    achievementKey: string,
    currentValue: number,
  ): Promise<UnlockedAchievement | null> {
    const achievement = await this.prisma.achievement.findUnique({
      where: { key: achievementKey },
    })

    if (!achievement) return null

    // Check if condition is met
    if (currentValue >= achievement.conditionValue) {
      return this.unlockAchievement(userId, achievementKey, currentValue)
    }

    // Update progress even if not unlocked
    const userAchievement = await this.prisma.userAchievement.findUnique({
      where: {
        userId_achievementId: {
          userId,
          achievementId: achievement.id,
        },
      },
    })

    if (!userAchievement) {
      await this.prisma.userAchievement.create({
        data: {
          userId,
          achievementId: achievement.id,
          progress: currentValue,
          isCompleted: false,
        },
      })
    } else if (!userAchievement.isCompleted) {
      await this.prisma.userAchievement.update({
        where: { id: userAchievement.id },
        data: { progress: currentValue },
      })
    }

    return null
  }

  /**
   * Unlock an achievement for a user
   */
  private async unlockAchievement(
    userId: string,
    achievementKey: string,
    progress?: number,
  ): Promise<UnlockedAchievement | null> {
    const achievement = await this.prisma.achievement.findUnique({
      where: { key: achievementKey },
    })

    if (!achievement) return null

    // Check if already unlocked
    const existing = await this.prisma.userAchievement.findUnique({
      where: {
        userId_achievementId: {
          userId,
          achievementId: achievement.id,
        },
      },
    })

    if (existing?.isCompleted) {
      return {
        achievement,
        isNewlyUnlocked: false,
      }
    }

    // Unlock the achievement
    const userAchievement = await this.prisma.userAchievement.upsert({
      where: {
        userId_achievementId: {
          userId,
          achievementId: achievement.id,
        },
      },
      create: {
        userId,
        achievementId: achievement.id,
        progress: progress || achievement.conditionValue,
        isCompleted: true,
        completedAt: new Date(),
      },
      update: {
        progress: progress || achievement.conditionValue,
        isCompleted: true,
        completedAt: new Date(),
      },
    })

    // Award rewards
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        xp: { increment: achievement.rewardXp },
        totalXp: { increment: achievement.rewardXp },
        coins: { increment: achievement.rewardCoins },
      },
    })

    // Create points history entry
    await this.prisma.pointsHistory.create({
      data: {
        userId,
        xpGained: achievement.rewardXp,
        coinsGained: achievement.rewardCoins,
        source: 'ACHIEVEMENT',
        sourceId: achievement.id,
        description: `Logro desbloqueado: ${achievement.title}`,
        levelBefore: 0, // You might want to track this
        levelAfter: 0,
      },
    })

    return {
      achievement,
      isNewlyUnlocked: true,
    }
  }

  /**
   * Manually check all achievements for a user (useful for migration or fixes)
   */
  async recheckAllAchievements(userId: string): Promise<UnlockedAchievement[]> {
    const unlocked: UnlockedAchievement[] = []

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        level: true,
        totalTasksCompleted: true,
        currentStreak: true,
        longestStreak: true,
      },
    })

    if (!user) return unlocked

    // Check all task-based achievements
    const taskKeys = [
      'FIRST_TASK',
      'TASKS_10',
      'TASKS_50',
      'TASKS_100',
      'TASKS_500',
    ]

    for (const key of taskKeys) {
      const result = await this.checkAndUnlock(
        userId,
        key,
        user.totalTasksCompleted,
      )
      if (result) unlocked.push(result)
    }

    // Check level achievements
    const levelKeys = ['LEVEL_5', 'LEVEL_10', 'LEVEL_25', 'LEVEL_50', 'LEVEL_100']
    for (const key of levelKeys) {
      const result = await this.checkAndUnlock(userId, key, user.level)
      if (result) unlocked.push(result)
    }

    // Check streak achievements
    const streakKeys = ['STREAK_7', 'STREAK_30', 'STREAK_100', 'STREAK_365']
    for (const key of streakKeys) {
      const result = await this.checkAndUnlock(userId, key, user.currentStreak)
      if (result) unlocked.push(result)
    }

    return unlocked
  }
}
