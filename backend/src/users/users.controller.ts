import { Controller, Get, Patch, Body, Param, UseGuards, Request, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req) {
    return this.usersService.getProfile(req.user.userId);
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  updateProfile(@Request() req, @Body() body: { name?: string }) {
    return this.usersService.updateById(req.user.userId, body);
  }

  @Post('wishlist/:carId')
  @UseGuards(JwtAuthGuard)
  toggleWishlist(@Request() req, @Param('carId') carId: string) {
    return this.usersService.toggleWishlist(req.user.userId, carId);
  }
}
