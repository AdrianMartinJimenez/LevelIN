import { Injectable, NotFoundException, ConflictException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { UpdateProfileDto } from './dto/update-profile.dto'

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        displayName: true,
        bio: true,
        avatar: true,
        image: true,
        role: true,
        level: true,
        xp: true,
        totalXp: true,
        strength: true,
        intelligence: true,
        dexterity: true,
        vitality: true,
        luck: true,
        charisma: true,
        totalTasksCompleted: true,
        currentStreak: true,
        longestStreak: true,
        lastActive: true,
        profileVisibility: true,
        showStats: true,
        showAchievements: true,
        showActivity: true,
        theme: true,
        avatarStyle: true,
        createdAt: true,
        emailVerified: true,
      },
    })

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    })
  }

  async findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        displayName: true,
        bio: true,
        avatar: true,
        level: true,
        xp: true,
        totalXp: true,
        role: true,
        createdAt: true,
        lastActive: true,
        profileVisibility: true,
        showStats: true,
        showAchievements: true,
        showActivity: true,
        strength: true,
        intelligence: true,
        dexterity: true,
        vitality: true,
        luck: true,
        charisma: true,
        totalTasksCompleted: true,
        currentStreak: true,
        longestStreak: true,
      },
    })
  }

  async getPublicProfile(username: string, requesterId?: string) {
    const user = await this.findByUsername(username)

    if (!user) {
      throw new NotFoundException('User not found')
    }

    // Check privacy settings
    if (user.profileVisibility === 'PRIVATE' && user.id !== requesterId) {
      throw new NotFoundException('Profile is private')
    }

    // Filter data based on privacy settings
    const publicData: any = {
      username: user.username,
      displayName: user.displayName,
      avatar: user.avatar,
      level: user.level,
      bio: user.bio,
      role: user.role,
      createdAt: user.createdAt,
    }

    if (user.showStats) {
      publicData.xp = user.xp
      publicData.totalXp = user.totalXp
      publicData.strength = user.strength
      publicData.intelligence = user.intelligence
      publicData.dexterity = user.dexterity
      publicData.vitality = user.vitality
      publicData.luck = user.luck
      publicData.charisma = user.charisma
    }

    if (user.showActivity) {
      publicData.totalTasksCompleted = user.totalTasksCompleted
      publicData.currentStreak = user.currentStreak
      publicData.longestStreak = user.longestStreak
      publicData.lastActive = user.lastActive
    }

    return publicData
  }

  async create(data: { email: string; password?: string; name?: string; username?: string }) {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      },
    })
  }

  async updateProfile(id: string, updateProfileDto: UpdateProfileDto) {
    // Check if username is already taken
    if (updateProfileDto.username) {
      const existingUser = await this.prisma.user.findUnique({
        where: { username: updateProfileDto.username },
      })

      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Username already taken')
      }
    }

    // Update lastActive
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        ...updateProfileDto,
        lastActive: new Date(),
      },
      select: {
        id: true,
        email: true,
        username: true,
        displayName: true,
        bio: true,
        avatar: true,
        level: true,
        xp: true,
        totalXp: true,
        strength: true,
        intelligence: true,
        dexterity: true,
        vitality: true,
        luck: true,
        charisma: true,
        totalTasksCompleted: true,
        currentStreak: true,
        longestStreak: true,
        profileVisibility: true,
        showStats: true,
        showAchievements: true,
        showActivity: true,
        theme: true,
        avatarStyle: true,
        role: true,
        createdAt: true,
        lastActive: true,
      },
    })

    return updatedUser
  }

  async update(id: string, data: { name?: string; image?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
        role: true,
        updatedAt: true,
      },
    })
  }
}
