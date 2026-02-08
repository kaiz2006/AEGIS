import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { Alert, AlertSeverity } from '../db/entities/alert.entity';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RbacGuard } from '../auth/rbac.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../db/entities/user.entity';

@Controller('alerts')
@UseGuards(JwtAuthGuard, RbacGuard)
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Get()
  @Roles(UserRole.VIEWER, UserRole.ANALYST, UserRole.SUPERVISOR, UserRole.ADMIN)
  async list(
    @Query('limit') limit = 50,
    @Query('offset') offset = 0,
    @Query('severity') severity?: string,
  ): Promise<{ data: Alert[]; total: number }> {
    const sevArray = severity
      ? (severity.split(',') as AlertSeverity[])
      : undefined;
    const [data, total] = await this.alertsService.listAlerts({
      limit: Number(limit),
      offset: Number(offset),
      severity: sevArray,
    });
    return { data, total };
  }
}

