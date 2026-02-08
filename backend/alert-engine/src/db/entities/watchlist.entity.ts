import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'watchlist_entries' })
export class WatchlistEntry {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column({ length: 128 })
  externalId!: string; // e.g. national ID or badge ID

  @Column({ length: 256 })
  name!: string;

  // In a real deployment this would likely be a vector/embedding
  // stored in a vector DB or a separate service. For now we keep
  // it as JSON metadata to demonstrate DB integration.
  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, unknown> | null;

  @Column({ default: true })
  active!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

