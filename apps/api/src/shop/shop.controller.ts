import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ShopService } from './shop.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('shop')
@UseGuards(JwtAuthGuard)
export class ShopController {
  constructor(private shopService: ShopService) {}

  @Get('items')
  getAllItems() {
    return this.shopService.getAllItems();
  }

  @Get('items/category/:category')
  getItemsByCategory(@Param('category') category: string) {
    return this.shopService.getItemsByCategory(category);
  }

  @Get('my-items')
  getUserItems(@Request() req: any) {
    return this.shopService.getUserItems(req.user.userId);
  }

  @Post('purchase/:itemId')
  purchaseItem(@Request() req: any, @Param('itemId') itemId: string) {
    return this.shopService.purchaseItem(req.user.userId, itemId);
  }

  @Get('power-ups')
  getActivePowerUps(@Request() req: any) {
    return this.shopService.getActivePowerUps(req.user.userId);
  }

  @Post('use/:userItemId')
  useItem(@Request() req: any, @Param('userItemId') userItemId: string) {
    return this.shopService.useItem(req.user.userId, userItemId);
  }

  @Post('equip/:userItemId')
  equipItem(@Request() req: any, @Param('userItemId') userItemId: string) {
    return this.shopService.equipItem(req.user.userId, userItemId);
  }
}
