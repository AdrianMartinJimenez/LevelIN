import { Controller, Get, Patch, Param, UseGuards, Request } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { AchievementsService } from './achievements.service'

@Controller('achievements')
@UseGuards(JwtAuthGuard)
export class AchievementsController {
  constructor(private readonly achievementsService: AchievementsService) {}

  @Get()
  async getUserAchievements(@Request() req: any) {
    return this.achievementsService.getUserAchievements(req.user.id)
  }

  @Get('stats')
  async getStats(@Request() req: any) {
    return this.achievementsService.getAchievementStats(req.user.id)
  }

  @Patch(':key/favorite')
  async toggleFavorite(@Request() req: any, @Param('key') key: string) {
    return this.achievementsService.toggleFavorite(req.user.id, key)
  }
}
