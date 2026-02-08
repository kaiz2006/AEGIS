import { Repository } from 'typeorm';
import { AuditLog } from '../db/entities/audit-log.entity';
export declare class AuditService {
    private readonly repo;
    constructor(repo: Repository<AuditLog>);
    log(userId: string, action: string, details: Record<string, unknown> | null, sourceIp: string): Promise<void>;
}
