import { Controller, Get, UseGuards, Request, Query } from '@nestjs/common'
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { PrismaService } from '../prisma/prisma.service'
import { getXpForLevel, getLevelProgress } from '../utils/level-calculator'

@ApiTags('stats')
@Controller('stats')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class StatsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('points-history')
  @ApiOperation({ summary: 'Get points history for current user' })
  @ApiQuery({ name: 'limit', required: false, description: 'Limit number of records' })
  @ApiResponse({ status: 200, description: 'Points history retrieved successfully' })
  async getPointsHistory(@Request() req: any, @Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit) : 50

    return this.prisma.pointsHistory.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: limitNum,
    })
  }

  @Get('overview')
  @ApiOperation({ summary: 'Get comprehensive stats overview' })
  @ApiResponse({ status: 200, description: 'Stats overview retrieved successfully' })
  async getOverview(@Request() req: any) {
    const userId = req.user.id

    // Get user data
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        level: true,
        xp: true,
        totalXp: true,
        coins: true,
        strength: true,
        intelligence: true,
        dexterity: true,
        vitality: true,
        luck: true,
        charisma: true,
        wisdom: true,
        totalTasksCompleted: true,
        currentStreak: true,
        longestStreak: true,
        createdAt: true,
      },
    })

    if (!user) {
      return null
    }

    // Calculate level progress
    const xpForNextLevel = getXpForLevel(user.level + 1)
    const levelProgress = getLevelProgress(user.level, user.xp)

    // Get task stats
    const [totalTasks, completedTasks, pendingTasks, inProgressTasks] = await Promise.all([
      this.prisma.task.count({ where: { userId } }),
      this.prisma.task.count({ where: { userId, status: 'COMPLETED' } }),
      this.prisma.task.count({ where: { userId, status: 'PENDING' } }),
      this.prisma.task.count({ where: { userId, status: 'IN_PROGRESS' } }),
    ])

    // Get total points earned
    const pointsSum = await this.prisma.task.aggregate({
      where: { userId, status: 'COMPLETED' },
      _sum: { earnedPoints: true },
    })

    // Get points by category
    const tasksByCategory = await this.prisma.task.groupBy({
      by: ['categoryId'],
      where: { userId, status: 'COMPLETED' },
      _count: true,
      _sum: { earnedPoints: true },
    })

    const categoriesData = await Promise.all(
      tasksByCategory.map(async (item) => {
        if (!item.categoryId) {
          return {
            category: 'Uncategorized',
            count: item._count,
            points: item._sum.earnedPoints || 0,
          }
        }
        const category = await this.prisma.category.findUnique({
          where: { id: item.categoryId },
        })
        return {
          category: category?.name || 'Unknown',
          icon: category?.icon,
          color: category?.color,
          count: item._count,
          points: item._sum.earnedPoints || 0,
        }
      })
    )

    // Get recent activity (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const recentTasks = await this.prisma.task.findMany({
      where: {
        userId,
        status: 'COMPLETED',
        completedAt: { gte: thirtyDaysAgo },
      },
      orderBy: { completedAt: 'asc' },
      select: {
        completedAt: true,
        earnedPoints: true,
      },
    })

    // Group by day
    const activityByDay: Record<string, { tasks: number; points: number }> = {}
    recentTasks.forEach((task) => {
      if (task.completedAt) {
        const date = task.completedAt.toISOString().split('T')[0]
        if (!activityByDay[date]) {
          activityByDay[date] = { tasks: 0, points: 0 }
        }
        activityByDay[date].tasks++
        activityByDay[date].points += task.earnedPoints || 0
      }
    })

    // Get attribute distribution
    const attributes = {
      strength: user.strength,
      intelligence: user.intelligence,
      dexterity: user.dexterity,
      vitality: user.vitality,
      luck: user.luck,
      charisma: user.charisma,
      wisdom: user.wisdom,
    }

    const totalAttributes = Object.values(attributes).reduce((a, b) => a + b, 0)
    const attributePercentages = Object.entries(attributes).map(([name, value]) => ({
      name,
      value,
      percentage: totalAttributes > 0 ? (value / totalAttributes) * 100 : 0,
    }))

    return {
      user: {
        level: user.level,
        xp: user.xp,
        totalXp: user.totalXp,
        xpForNextLevel,
        levelProgress,
        coins: user.coins,
      },
      tasks: {
        total: totalTasks,
        completed: completedTasks,
        pending: pendingTasks,
        inProgress: inProgressTasks,
        completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
      },
      points: {
        total: pointsSum._sum.earnedPoints || 0,
        byCategory: categoriesData,
      },
      streaks: {
        current: user.currentStreak,
        longest: user.longestStreak,
      },
      attributes: attributePercentages,
      activity: {
        last30Days: activityByDay,
        memberSince: user.createdAt,
        totalTasksCompleted: user.totalTasksCompleted,
      },
    }
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Get global leaderboard' })
  @ApiQuery({ name: 'limit', required: false, description: 'Number of users to return' })
  @ApiResponse({ status: 200, description: 'Leaderboard retrieved successfully' })
  async getLeaderboard(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit) : 10

    const topUsers = await this.prisma.user.findMany({
      where: {
        profileVisibility: 'PUBLIC',
      },
      orderBy: [{ totalXp: 'desc' }, { level: 'desc' }],
      take: limitNum,
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        level: true,
        totalXp: true,
        totalTasksCompleted: true,
        currentStreak: true,
      },
    })

    return topUsers.map((user, index) => ({
      rank: index + 1,
      ...user,
    }))
  }
}
