import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const existing = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (existing) {
      throw new ConflictException('用户名已存在');
    }
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const roleIds = dto.roleIds ?? [];
    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        password: hashedPassword,
        roles: {
          create: roleIds.map((roleId) => ({ roleId })),
        },
      },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });
    return this.excludePassword(user);
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: {
        roles: {
          include: { role: true },
        },
      },
    });
    return users.map((u) => this.excludePassword(u));
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });
    if (!user) {
      throw new NotFoundException('用户不存在');
    }
    return this.excludePassword(user);
  }

  async findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findOne(id);
    const data: { username?: string; password?: string } = {};
    if (dto.username) data.username = dto.username;
    if (dto.password) data.password = await bcrypt.hash(dto.password, 10);
    if (dto.username) {
      const existing = await this.prisma.user.findFirst({
        where: { username: dto.username, NOT: { id } },
      });
      if (existing) throw new ConflictException('用户名已存在');
    }
    const user = await this.prisma.user.update({
      where: { id },
      data,
      include: {
        roles: {
          include: { role: true },
        },
      },
    });
    if (dto.roleIds !== undefined) {
      await this.prisma.userRole.deleteMany({ where: { userId: id } });
      if (dto.roleIds.length > 0) {
        await this.prisma.userRole.createMany({
          data: dto.roleIds.map((roleId) => ({ userId: id, roleId })),
        });
      }
      return this.findOne(id);
    }
    return this.excludePassword(user);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.user.delete({ where: { id } });
    return { success: true };
  }

  private excludePassword<T extends { password?: string }>(user: T) {
    const { password, ...rest } = user;
    return rest;
  }
}
