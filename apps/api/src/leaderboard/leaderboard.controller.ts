import { Controller, Get, Query, Param, UseGuards, Request } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('leaderboard')
export class LeaderboardController {
  constructor(private leaderboardService: LeaderboardService) {}

  @Get('global')
  getGlobalLeaderboard(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.leaderboardService.getGlobalLeaderboard(
      limit ? parseInt(limit) : 100,
      offset ? parseInt(offset) : 0,
    );
  }

  @Get('category/:categoryId')
  getLeaderboardByCategory(
    @Param('categoryId') categoryId: string,
    @Query('limit') limit?: string,
  ) {
    return this.leaderboardService.getLeaderboardByCategory(
      categoryId,
      limit ? parseInt(limit) : 50,
    );
  }

  @Get('streaks')
  getStreakLeaderboard(@Query('limit') limit?: string) {
    return this.leaderboardService.getStreakLeaderboard(
      limit ? parseInt(limit) : 50,
    );
  }

  @Get('friends')
  @UseGuards(JwtAuthGuard)
  getFriendsLeaderboard(@Request() req: any, @Query('limit') limit?: string) {
    return this.leaderboardService.getFriendsLeaderboard(
      req.user.userId,
      limit ? parseInt(limit) : 50,
    );
  }

  @Get('rank')
  @UseGuards(JwtAuthGuard)
  getUserRank(@Request() req: any) {
    return this.leaderboardService.getUserRank(req.user.userId);
  }
}
