import { Module } from '@nestjs/common'
import { AchievementsService } from './achievements.service'
import { AchievementsController } from './achievements.controller'
import { AchievementDetectorService } from './achievement-detector.service'
import { PrismaModule } from '../prisma/prisma.module'

@Module({
  imports: [PrismaModule],
  controllers: [AchievementsController],
  providers: [AchievementsService, AchievementDetectorService],
  exports: [AchievementsService, AchievementDetectorService],
})
export class AchievementsModule {}
