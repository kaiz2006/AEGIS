import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum UserRole {
  VIEWER = 'VIEWER',
  ANALYST = 'ANALYST',
  SUPERVISOR = 'SUPERVISOR',
  ADMIN = 'ADMIN',
}

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column()
  username!: string;

  @Column()
  passwordHash!: string;

  @Column({ type: 'enum', enum: UserRole, array: true })
  roles!: UserRole[];

  @Column({ default: true })
  active!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

