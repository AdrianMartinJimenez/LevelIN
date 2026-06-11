import { Module } from '@nestjs/common'
import { TasksService } from './tasks.service'
import { TasksController } from './tasks.controller'
import { PrismaModule } from '../prisma/prisma.module'
import { AchievementsModule } from '../achievements/achievements.module'

@Module({
  imports: [PrismaModule, AchievementsModule],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService],
})
export class TasksModule {}
