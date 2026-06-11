import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ThrottlerModule } from '@nestjs/throttler'
import { PrismaModule } from './prisma/prisma.module'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './users/users.module'
import { TasksModule } from './tasks/tasks.module'
import { StatsModule } from './stats/stats.module'
import { AchievementsModule } from './achievements/achievements.module'
import { ShopModule } from './shop/shop.module'
import { LeaderboardModule } from './leaderboard/leaderboard.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.THROTTLE_TTL || '60') * 1000,
        limit: parseInt(process.env.THROTTLE_LIMIT || '10'),
      },
    ]),
    PrismaModule,
    AuthModule,
    UsersModule,
    TasksModule,
    StatsModule,
    AchievementsModule,
    ShopModule,
    LeaderboardModule,
  ],
})
export class AppModule {}
