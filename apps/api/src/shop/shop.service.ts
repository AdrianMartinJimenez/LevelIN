import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ShopService {
  constructor(private prisma: PrismaService) {}

  async getAllItems() {
    return this.prisma.shopItem.findMany({
      where: { isAvailable: true },
      orderBy: [
        { category: 'asc' },
        { coinCost: 'asc' },
      ],
    });
  }

  async getItemsByCategory(category: string) {
    return this.prisma.shopItem.findMany({
      where: {
        isAvailable: true,
        category: category as any,
      },
      orderBy: { coinCost: 'asc' },
    });
  }

  async getUserItems(userId: string) {
    return this.prisma.userItem.findMany({
      where: { userId },
      include: {
        shopItem: true,
      },
      orderBy: { purchasedAt: 'desc' },
    });
  }

  async purchaseItem(userId: string, itemId: string) {
    // Get user and item
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    const item = await this.prisma.shopItem.findUnique({ where: { id: itemId } });

    if (!user || !item) {
      throw new Error('User or item not found');
    }

    if (!item.isAvailable) {
      throw new Error('Item is not available');
    }

    if (user.coins < item.coinCost) {
      throw new Error('Insufficient coins');
    }

    if (user.level < item.levelRequired) {
      throw new Error(`Level ${item.levelRequired} required`);
    }

    // Check stock
    if (item.stock !== null && item.stock <= 0) {
      throw new Error('Item out of stock');
    }

    // Process purchase in transaction
    return this.prisma.$transaction(async (tx) => {
      // Deduct coins
      await tx.user.update({
        where: { id: userId },
        data: { coins: { decrement: item.coinCost } },
      });

      // Decrease stock if limited
      if (item.stock !== null) {
        await tx.shopItem.update({
          where: { id: itemId },
          data: { stock: { decrement: 1 } },
        });
      }

      // Create user item
      const userItem = await tx.userItem.create({
        data: {
          userId,
          itemId,
        },
        include: {
          shopItem: true,
        },
      });

      // If it's a power-up, activate it
      if (item.category === 'POWER_UP' && item.effectDuration) {
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + item.effectDuration);

        await tx.powerUp.create({
          data: {
            userId,
            type: item.effectType as any,
            name: item.name,
            icon: item.icon,
            multiplier: item.effectValue || 1.0,
            expiresAt,
          },
        });
      }

      // Record transaction
      await tx.pointsHistory.create({
        data: {
          userId,
          coinsGained: -item.coinCost,
          source: 'PURCHASE',
          sourceId: itemId,
          levelBefore: user.level,
          levelAfter: user.level,
          description: `Purchased ${item.name}`,
        },
      });

      return userItem;
    });
  }

  async getActivePowerUps(userId: string) {
    const now = new Date();
    
    // Deactivate expired power-ups
    await this.prisma.powerUp.updateMany({
      where: {
        userId,
        isActive: true,
        expiresAt: { lte: now },
      },
      data: { isActive: false },
    });

    // Return active power-ups
    return this.prisma.powerUp.findMany({
      where: {
        userId,
        isActive: true,
        expiresAt: { gte: now },
      },
      orderBy: { expiresAt: 'asc' },
    });
  }

  async useItem(userId: string, userItemId: string) {
    const userItem = await this.prisma.userItem.findUnique({
      where: { id: userItemId },
      include: { shopItem: true },
    });

    if (!userItem || userItem.userId !== userId) {
      throw new Error('Item not found');
    }

    if (userItem.isConsumed) {
      throw new Error('Item already consumed');
    }

    const item = userItem.shopItem;

    // Mark as consumed
    await this.prisma.userItem.update({
      where: { id: userItemId },
      data: { isConsumed: true },
    });

    // Apply effects based on item type
    if (item.category === 'POWER_UP' && item.effectDuration) {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + item.effectDuration);

      await this.prisma.powerUp.create({
        data: {
          userId,
          type: item.effectType as any,
          name: item.name,
          icon: item.icon,
          multiplier: item.effectValue || 1.0,
          expiresAt,
        },
      });
    }

    return { success: true, message: `${item.name} activated!` };
  }

  async equipItem(userId: string, userItemId: string) {
    const userItem = await this.prisma.userItem.findUnique({
      where: { id: userItemId },
      include: { shopItem: true },
    });

    if (!userItem || userItem.userId !== userId) {
      throw new Error('Item not found');
    }

    if (userItem.shopItem.category !== 'COSMETIC') {
      throw new Error('Only cosmetic items can be equipped');
    }

    // Unequip all items of the same cosmetic type first
    await this.prisma.userItem.updateMany({
      where: {
        userId,
        isEquipped: true,
      },
      data: { isEquipped: false },
    });

    // Equip this item
    await this.prisma.userItem.update({
      where: { id: userItemId },
      data: { isEquipped: true },
    });

    return { success: true, message: 'Item equipped!' };
  }
}
