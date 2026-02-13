import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrizesService } from './prizes.service';
import { CreatePrizeDto } from './dto/create-prize.dto';
import { UpdatePrizeDto } from './dto/update-prize.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('抽奖奖品管理')
@Controller('prizes')
@UseGuards(JwtAuthGuard)
export class PrizesController {
  constructor(private readonly prizesService: PrizesService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles('admin', 'operator')
  create(@Body() createPrizeDto: CreatePrizeDto) {
    return this.prizesService.create(createPrizeDto);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('admin', 'operator', 'viewer')
  findAll() {
    return this.prizesService.findAll();
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles('admin', 'operator', 'viewer')
  findOne(@Param('id') id: string) {
    return this.prizesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('admin', 'operator')
  update(@Param('id') id: string, @Body() updatePrizeDto: UpdatePrizeDto) {
    return this.prizesService.update(id, updatePrizeDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.prizesService.remove(id);
  }
}
