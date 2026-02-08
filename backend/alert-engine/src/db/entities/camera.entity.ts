import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Alert } from './alert.entity';

@Entity({ name: 'cameras' })
export class Camera {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  externalId!: string;

  @Column()
  locationId!: string;

  @Column({ nullable: true })
  description?: string | null;

  @Column({ default: true })
  active!: boolean;

  @OneToMany(() => Alert, (alert) => alert.camera)
  alerts!: Alert[];
}

