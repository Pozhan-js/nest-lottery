import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requiredRoles?.length) return true;

    const { user } = context.switchToHttp().getRequest();
    if (!user?.sub) return false;

    const userRoles = await this.prisma.userRole.findMany({
      where: { userId: user.sub },
      include: { role: true },
    });
    const roleCodes = userRoles.map((ur) => ur.role.code);
    const hasRole = requiredRoles.some((r) => roleCodes.includes(r));
    if (!hasRole) {
      throw new ForbiddenException('权限不足');
    }
    return true;
  }
}
