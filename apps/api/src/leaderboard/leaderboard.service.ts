import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface LeaderboardEntry {
  userId: string;
  username: string;
  displayName: string | null;
  avatar: string | null;
  avatarStyle: any;
  level: number;
  totalXp: number;
  coins: number;
  totalTasksCompleted: number;
  currentStreak: number;
  rank: number;
}

@Injectable()
export class LeaderboardService {
  constructor(private prisma: PrismaService) {}

  async getGlobalLeaderboard(limit = 100, offset = 0): Promise<LeaderboardEntry[]> {
    const users = await this.prisma.user.findMany({
      where: {
        profileVisibility: 'PUBLIC',
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        avatarStyle: true,
        level: true,
        totalXp: true,
        coins: true,
        totalTasksCompleted: true,
        currentStreak: true,
      },
      orderBy: [
        { level: 'desc' },
        { totalXp: 'desc' },
      ],
      take: limit,
      skip: offset,
    });

    return users.map((user, index) => ({
      userId: user.id,
      username: user.username || 'Anonymous',
      displayName: user.displayName,
      avatar: user.avatar,
      avatarStyle: user.avatarStyle,
      level: user.level,
      totalXp: user.totalXp,
      coins: user.coins,
      totalTasksCompleted: user.totalTasksCompleted,
      currentStreak: user.currentStreak,
      rank: offset + index + 1,
    }));
  }

  async getLeaderboardByCategory(categoryId: string, limit = 50): Promise<any[]> {
    // Get users with most tasks completed in this category
    const result = await this.prisma.$queryRaw`
      SELECT 
        u.id as "userId",
        u.username,
        u."displayName",
        u.avatar,
        u."avatarStyle",
        u.level,
        COUNT(t.id) as "tasksCompleted",
        SUM(t."earnedPoints") as "totalPoints"
      FROM users u
      INNER JOIN tasks t ON t."userId" = u.id
      WHERE t."categoryId" = ${categoryId}
        AND t.status = 'COMPLETED'
        AND u."profileVisibility" = 'PUBLIC'
      GROUP BY u.id
      ORDER BY "tasksCompleted" DESC, "totalPoints" DESC
      LIMIT ${limit}
    `;

    return (result as any[]).map((entry, index) => ({
      ...entry,
      rank: index + 1,
      tasksCompleted: Number(entry.tasksCompleted),
      totalPoints: Number(entry.totalPoints),
    }));
  }

  async getStreakLeaderboard(limit = 50): Promise<LeaderboardEntry[]> {
    const users = await this.prisma.user.findMany({
      where: {
        profileVisibility: 'PUBLIC',
        currentStreak: { gt: 0 },
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        avatarStyle: true,
        level: true,
        totalXp: true,
        coins: true,
        totalTasksCompleted: true,
        currentStreak: true,
      },
      orderBy: [
        { currentStreak: 'desc' },
        { totalTasksCompleted: 'desc' },
      ],
      take: limit,
    });

    return users.map((user, index) => ({
      userId: user.id,
      username: user.username || 'Anonymous',
      displayName: user.displayName,
      avatar: user.avatar,
      avatarStyle: user.avatarStyle,
      level: user.level,
      totalXp: user.totalXp,
      coins: user.coins,
      totalTasksCompleted: user.totalTasksCompleted,
      currentStreak: user.currentStreak,
      rank: index + 1,
    }));
  }

  async getUserRank(userId: string): Promise<{
    globalRank: number;
    totalUsers: number;
    percentile: number;
  }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { level: true, totalXp: true },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Count users with higher level or same level but more XP
    const usersAbove = await this.prisma.user.count({
      where: {
        OR: [
          { level: { gt: user.level } },
          {
            level: user.level,
            totalXp: { gt: user.totalXp },
          },
        ],
      },
    });

    const totalUsers = await this.prisma.user.count();

    return {
      globalRank: usersAbove + 1,
      totalUsers,
      percentile: Math.round(((totalUsers - usersAbove) / totalUsers) * 100),
    };
  }

  async getFriendsLeaderboard(userId: string, limit = 50): Promise<LeaderboardEntry[]> {
    // Get user's friends
    const friendships = await this.prisma.friendship.findMany({
      where: {
        OR: [
          { userId, status: 'ACCEPTED' },
          { friendId: userId, status: 'ACCEPTED' },
        ],
      },
      select: {
        userId: true,
        friendId: true,
      },
    });

    // Extract friend IDs
    const friendIds = friendships.map((f: any) =>
      f.userId === userId ? f.friendId : f.userId
    );

    // Include the user themselves
    friendIds.push(userId);

    // Get leaderboard for these users
    const users = await this.prisma.user.findMany({
      where: {
        id: { in: friendIds },
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        avatarStyle: true,
        level: true,
        totalXp: true,
        coins: true,
        totalTasksCompleted: true,
        currentStreak: true,
      },
      orderBy: [
        { level: 'desc' },
        { totalXp: 'desc' },
      ],
      take: limit,
    });

    return users.map((user, index) => ({
      userId: user.id,
      username: user.username || 'Anonymous',
      displayName: user.displayName,
      avatar: user.avatar,
      avatarStyle: user.avatarStyle,
      level: user.level,
      totalXp: user.totalXp,
      coins: user.coins,
      totalTasksCompleted: user.totalTasksCompleted,
      currentStreak: user.currentStreak,
      rank: index + 1,
    }));
  }
}
