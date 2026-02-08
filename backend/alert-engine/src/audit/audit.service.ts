import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../db/entities/audit-log.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private readonly repo: Repository<AuditLog>,
  ) {}

  async log(
    userId: string,
    action: string,
    details: Record<string, unknown> | null,
    sourceIp: string,
  ): Promise<void> {
    const entry = this.repo.create({
      userId,
      action,
      details,
      sourceIp,
    });
    await this.repo.save(entry);
  }
}

