import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUser.dto';
import { Public } from 'src/common/decorators/public';
import { UpdateUserRoleDto } from './dto/changeUserRole.dto';
import { UserRole } from 'prisma/generated';
import { Roles } from 'src/common/decorators/role';

@Controller('/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Public()
  @Post('/')
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }

  @Roles([UserRole.admin])
  @Patch('/:id/role')
  updateUserRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserRoleDto,
  ) {
    return this.userService.updateUserRole(id, dto);
  }
}
