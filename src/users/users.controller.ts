import { Controller, Get, Body, UseGuards, Patch, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { JwtGuard } from '../auth/guard';
import { getuser } from '../auth/decorator';
import type { User } from '@prisma/client';
import { UpdateUserDto } from './dto';
import { PrismaService } from '../prisma/prisma.service';

@UseGuards(JwtGuard)
@Controller('users')
export class UsersController {
  constructor(private userservice: UsersService) { }
  @Get('me')
  getme(@getuser() user: User) {
    return user;
  }
  @Patch('EditUser')
  async edituser(@getuser('id') userId: number, @Body() dto: UpdateUserDto) {
    return this.userservice.edituser(userId, dto);
  }
}
