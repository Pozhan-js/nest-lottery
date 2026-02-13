import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateParticipantDto } from './dto/create-participant.dto';
import { UpdateParticipantDto } from './dto/update-participant.dto';

@Injectable()
export class ParticipantsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateParticipantDto) {
    return this.prisma.participant.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.participant.findMany({
      include: { user: true },
    });
  }

  async findOne(id: string) {
    const participant = await this.prisma.participant.findUnique({
      where: { id },
      include: {
        user: true,
        lotteryRecords: true,
      },
    });
    if (!participant) {
      throw new NotFoundException('参与人员不存在');
    }
    return participant;
  }

  async update(id: string, dto: UpdateParticipantDto) {
    await this.findOne(id);
    return this.prisma.participant.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.participant.delete({ where: { id } });
    return { success: true };
  }
}
