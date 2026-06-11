import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateTaskDto, UpdateTaskDto, CompleteTaskDto } from './dto/task.dto'
import { AchievementsService } from '../achievements/achievements.service'
import {
  getLevelFromXp,
  getStreakMultiplier,
  getSpeedBonus,
  getCategoryBonus,
  calculateTotalXp,
  calculateCoinsFromXp,
} from '../utils/level-calculator'

@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService,
    private achievementsService: AchievementsService,
  ) {}

  async create(userId: string, createTaskDto: CreateTaskDto) {
    const { dueDate, ...restData } = createTaskDto

    // Calculate base points based on difficulty if not provided
    let basePoints = createTaskDto.basePoints || 50
    if (!createTaskDto.basePoints) {
      switch (createTaskDto.difficulty) {
        case 'EASY':
          basePoints = 25
          break
        case 'MEDIUM':
          basePoints = 50
          break
        case 'HARD':
          basePoints = 100
          break
      }
    }

    return this.prisma.task.create({
      data: {
        ...restData,
        basePoints,
        dueDate: dueDate ? new Date(dueDate) : null,
        userId,
      },
      include: {
        category: true,
        goal: true,
      },
    })
  }

  async findAll(userId: string, filters?: { status?: string; categoryId?: string; goalId?: string }) {
    const where: any = { userId }

    if (filters?.status) {
      where.status = filters.status
    }
    if (filters?.categoryId) {
      where.categoryId = filters.categoryId
    }
    if (filters?.goalId) {
      where.goalId = filters.goalId
    }

    return this.prisma.task.findMany({
      where,
      include: {
        category: true,
        goal: true,
      },
      orderBy: [
        { status: 'asc' },
        { dueDate: 'asc' },
        { createdAt: 'desc' },
      ],
    })
  }

  async findOne(id: string, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        category: true,
        goal: true,
      },
    })

    if (!task) {
      throw new NotFoundException('Task not found')
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('You do not have access to this task')
    }

    return task
  }

  async update(id: string, userId: string, updateTaskDto: UpdateTaskDto) {
    await this.findOne(id, userId) // Check ownership

    const { dueDate, ...restData } = updateTaskDto

    return this.prisma.task.update({
      where: { id },
      data: {
        ...restData,
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
      include: {
        category: true,
        goal: true,
      },
    })
  }

  async complete(id: string, userId: string, completeTaskDto?: CompleteTaskDto) {
    const task = await this.findOne(id, userId)

    if (task.status === 'COMPLETED') {
      throw new ForbiddenException('Task is already completed')
    }

    // Get current user data
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        level: true,
        xp: true,
        totalXp: true,
        currentStreak: true,
        lastTaskCompletedAt: true,
        coins: true,
      },
    })

    if (!user) {
      throw new NotFoundException('User not found')
    }

    const completedAt = new Date()

    // Calculate streak (check if last task was completed yesterday)
    const lastCompleted = user.lastTaskCompletedAt
    let currentStreak = user.currentStreak
    if (lastCompleted) {
      const daysSinceLastTask = Math.floor(
        (completedAt.getTime() - lastCompleted.getTime()) / (1000 * 60 * 60 * 24)
      )
      if (daysSinceLastTask === 1) {
        // Continue streak
        currentStreak += 1
      } else if (daysSinceLastTask > 1) {
        // Streak broken
        currentStreak = 1
      }
      // If same day, keep current streak
    } else {
      currentStreak = 1
    }

    // Calculate multipliers and bonuses
    const streakMultiplier = getStreakMultiplier(currentStreak)
    const speedBonus = getSpeedBonus(task.dueDate, completedAt)
    const categoryBonus = task.category ? getCategoryBonus(task.category.name) : 0

    // Calculate total XP
    const baseXp = task.basePoints + task.bonusPoints
    const totalXpGained = calculateTotalXp(baseXp, streakMultiplier, speedBonus, categoryBonus)

    // Calculate coins earned
    const coinsGained = calculateCoinsFromXp(totalXpGained)

    // Calculate new totals
    const newTotalXp = user.totalXp + totalXpGained
    const newLevel = getLevelFromXp(newTotalXp)
    const levelBefore = user.level
    const leveledUp = newLevel > levelBefore

    // Calculate XP for current level (reset XP on level up handled differently)
    // We'll keep cumulative XP in totalXp and current level XP in xp
    const xpForCurrentLevel = user.xp + totalXpGained

    // Complete the task
    const updatedTask = await this.prisma.task.update({
      where: { id },
      data: {
        status: 'COMPLETED',
        completedAt,
        earnedPoints: totalXpGained,
        timeSpentMin: completeTaskDto?.timeSpentMin,
      },
      include: {
        category: true,
        goal: true,
      },
    })

    // Update user stats
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        level: newLevel,
        xp: xpForCurrentLevel,
        totalXp: newTotalXp,
        coins: { increment: coinsGained },
        totalTasksCompleted: { increment: 1 },
        currentStreak,
        longestStreak: Math.max(user.currentStreak, currentStreak),
        strength: { increment: task.strengthBonus },
        intelligence: { increment: task.intelligenceBonus },
        dexterity: { increment: task.dexterityBonus },
        vitality: { increment: task.vitalityBonus },
        luck: { increment: task.luckBonus },
        charisma: { increment: task.charismaBonus },
        wisdom: { increment: task.wisdomBonus || 0 },
        lastTaskCompletedAt: completedAt,
        lastActive: completedAt,
      },
    })

    // Create points history record
    await this.prisma.pointsHistory.create({
      data: {
        userId,
        xpGained: totalXpGained,
        coinsGained,
        source: 'TASK_COMPLETION',
        sourceId: task.id,
        streakMultiplier,
        speedBonus,
        categoryBonus,
        strengthGained: task.strengthBonus,
        intelligenceGained: task.intelligenceBonus,
        dexterityGained: task.dexterityBonus,
        vitalityGained: task.vitalityBonus,
        luckGained: task.luckBonus,
        charismaGained: task.charismaBonus,
        wisdomGained: task.wisdomBonus || 0,
        levelBefore,
        levelAfter: newLevel,
        description: `Completed task: ${task.title}`,
      },
    })

    // Check achievements
    const categoriesWithTasks = await this.prisma.task.groupBy({
      by: ['categoryId'],
      where: { userId, status: 'COMPLETED', categoryId: { not: null } },
    })

    const unlockedAchievements = await this.achievementsService.checkAndUnlock(userId, {
      totalTasksCompleted: (await this.prisma.user.findUnique({
        where: { id: userId },
        select: { totalTasksCompleted: true },
      }))?.totalTasksCompleted ?? 0,
      currentStreak,
      longestStreak: Math.max(user.currentStreak, currentStreak),
      level: newLevel,
      completedAt,
      taskDifficulty: task.difficulty,
      timeSpentMin: completeTaskDto?.timeSpentMin ?? null,
      categoriesWithTasks: categoriesWithTasks.length,
    })

    return {
      task: updatedTask,
      rewards: {
        xpGained: totalXpGained,
        coinsGained,
        leveledUp,
        newLevel,
        currentStreak,
        streakMultiplier,
        bonuses: {
          speed: speedBonus,
          category: categoryBonus,
        },
        attributes: {
          strength: task.strengthBonus,
          intelligence: task.intelligenceBonus,
          dexterity: task.dexterityBonus,
          vitality: task.vitalityBonus,
          luck: task.luckBonus,
          charisma: task.charismaBonus,
          wisdom: task.wisdomBonus || 0,
        },
        achievements: unlockedAchievements,
      },
    }
  }

  async delete(id: string, userId: string) {
    await this.findOne(id, userId) // Check ownership

    return this.prisma.task.delete({
      where: { id },
    })
  }

  async getStats(userId: string) {
    const totalTasks = await this.prisma.task.count({ where: { userId } })
    const completedTasks = await this.prisma.task.count({
      where: { userId, status: 'COMPLETED' },
    })
    const pendingTasks = await this.prisma.task.count({
      where: { userId, status: 'PENDING' },
    })
    const inProgressTasks = await this.prisma.task.count({
      where: { userId, status: 'IN_PROGRESS' },
    })

    const totalPoints = await this.prisma.task.aggregate({
      where: { userId, status: 'COMPLETED' },
      _sum: { earnedPoints: true },
    })

    return {
      total: totalTasks,
      completed: completedTasks,
      pending: pendingTasks,
      inProgress: inProgressTasks,
      totalPointsEarned: totalPoints._sum.earnedPoints || 0,
    }
  }
}
