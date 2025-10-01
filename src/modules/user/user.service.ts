import { BadRequestException, Injectable } from '@nestjs/common';
import { UserRepository } from 'src/data/repositories/user.repository';
import { CreateUserDto } from './dto/createUser.dto';
import { plainToInstance } from 'class-transformer';
import { hash } from 'bcrypt';
import { UserRole } from 'prisma/generated';
import { PrivateUserDto } from './dto/privateUser.dto';
import { UpdateUserRoleDto } from './dto/changeUserRole.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async create({ username, password, email }: CreateUserDto) {
    const [withEmail, withUsername] = await Promise.all([
      this.userRepository.findByEmail(email),
      this.userRepository.findByUsername(username),
    ]);
    if (withEmail || withUsername)
      throw new BadRequestException(
        `User with this email or username already exists`,
      );
    const passwordHash = await hash(password, 10);
    const user = this.userRepository.create({
      email,
      passwordHash,
      username,
      role: UserRole.user,
    });
    return plainToInstance(PrivateUserDto, user);
  }

  async updateUserRole(id: number, { role }: UpdateUserRoleDto) {
    const user = await this.userRepository.updateById(id, {
      role,
    });
    return plainToInstance(PrivateUserDto, user);
  }
}
