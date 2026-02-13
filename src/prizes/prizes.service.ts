import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePrizeDto } from './dto/create-prize.dto';
import { UpdatePrizeDto } from './dto/update-prize.dto';

@Injectable()
export class PrizesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePrizeDto) {
    const totalCount = dto.totalCount ?? 0;
    return this.prisma.prize.create({
      data: {
        name: dto.name,
        description: dto.description,
        totalCount,
        remainingCount: totalCount,
        image: dto.image,
      },
    });
  }

  async findAll() {
    return this.prisma.prize.findMany();
  }

  async findOne(id: string) {
    const prize = await this.prisma.prize.findUnique({
      where: { id },
      include: { lotteryRecords: true },
    });
    if (!prize) {
      throw new NotFoundException('奖品不存在');
    }
    return prize;
  }

  async update(id: string, dto: UpdatePrizeDto) {
    await this.findOne(id);
    const data: Record<string, unknown> = {};
    if (dto.name !== undefined) data.name = dto.name;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.image !== undefined) data.image = dto.image;
    if (dto.totalCount !== undefined) {
      const current = await this.prisma.prize.findUnique({
        where: { id },
      });
      if (current) {
        const drawn = current.totalCount - current.remainingCount;
        const newRemaining = Math.max(0, dto.totalCount - drawn);
        data.totalCount = dto.totalCount;
        data.remainingCount = newRemaining;
      }
    }
    return this.prisma.prize.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.prize.delete({ where: { id } });
    return { success: true };
  }
}
