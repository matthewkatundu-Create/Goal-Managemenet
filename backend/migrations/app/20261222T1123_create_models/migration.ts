#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/591060f128c5ba98eebe424cfd2d9e0f2135d938c7c90b2143c0c2dc9d67900d/contract';
import endContract from '../../snapshots/591060f128c5ba98eebe424cfd2d9e0f2135d938c7c90b2143c0c2dc9d67900d/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  lit,
  primaryKey,
  unique,
} from '@prisma/orm-mariadb/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'comments',
        columns: [
          col('authorId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('content', 'text', { notNull: true, codecRef: { codecId: 'mysql/text@1' } }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('editedAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('progressUpdateId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'goals',
        columns: [
          col('category', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('completedAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('currentValue', 'decimal(12,2)', {
            codecRef: {
              codecId: 'mysql/decimal-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('deletedAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'mysql/text@1' } }),
          col('groupId', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('ownerId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('progress', 'decimal(5,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: {
              codecId: 'mysql/decimal-bignumber@1',
              typeParams: { precision: 5, scale: 2 },
            },
          }),
          col('sourceGoalId', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('startDate', 'date', { notNull: true, codecRef: { codecId: 'mysql/date-string@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('NOT_STARTED'),
            codecRef: { codecId: 'mysql/text@1' },
          }),
          col('targetDate', 'date', {
            notNull: true,
            codecRef: { codecId: 'mysql/date-string@1' },
          }),
          col('targetValue', 'decimal(12,2)', {
            codecRef: {
              codecId: 'mysql/decimal-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('trackingMethod', 'text', { notNull: true, codecRef: { codecId: 'mysql/text@1' } }),
          col('updatedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('year', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'group_invitations',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('groupId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('inviteeId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('inviterId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('respondedAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'mysql/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['groupId', 'inviteeId'], { name: 'group_invitations_groupId_inviteeId_key' }),
        ],
      }),
      this.createTable({
        table: 'group_memberships',
        columns: [
          col('groupId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('joinedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('role', 'text', {
            notNull: true,
            default: lit('MEMBER'),
            codecRef: { codecId: 'mysql/text@1' },
          }),
          col('userId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['groupId', 'userId'], { name: 'group_memberships_groupId_userId_key' }),
        ],
      }),
      this.createTable({
        table: 'introductory_messages',
        columns: [
          col('content', 'text', { notNull: true, codecRef: { codecId: 'mysql/text@1' } }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('pairKey', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('recipientId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('senderId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['pairKey'], { name: 'introductory_messages_pairKey_key' }),
        ],
      }),
      this.createTable({
        table: 'milestones',
        columns: [
          col('completedAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('goalId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('position', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'notifications',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('dedupeKey', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'mysql/text@1' } }),
          col('readAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('relatedId', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'mysql/text@1' } }),
          col('userId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['dedupeKey'], { name: 'notifications_dedupeKey_key' }),
        ],
      }),
      this.createTable({
        table: 'password_reset_tokens',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('expiresAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('tokenHash', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('usedAt', 'datetime(3)', {
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['tokenHash'], { name: 'password_reset_tokens_tokenHash_key' }),
        ],
      }),
      this.createTable({
        table: 'progress_updates',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('goalId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('note', 'text', { codecRef: { codecId: 'mysql/text@1' } }),
          col('percentage', 'decimal(5,2)', {
            notNull: true,
            codecRef: {
              codecId: 'mysql/decimal-bignumber@1',
              typeParams: { precision: 5, scale: 2 },
            },
          }),
          col('submittedById', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('value', 'decimal(12,2)', {
            codecRef: {
              codecId: 'mysql/decimal-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'user_groups',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'mysql/text@1' } }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('leaderId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('name', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('updatedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'users',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('discoveryOptIn', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('email', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('emailNotifications', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('name', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('passwordHash', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('theme', 'varchar(191)', {
            notNull: true,
            default: lit('light'),
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('timezone', 'varchar(191)', {
            notNull: true,
            default: lit('Africa/Blantyre'),
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('updatedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id']), unique(['email'], { name: 'users_email_key' })],
      }),
      this.createIndex({
        table: 'comments',
        index: 'comments_authorId_idx_e47547ed',
        columns: ['authorId'],
      }),
      this.createIndex({
        table: 'comments',
        index: 'comments_progressUpdateId_idx_cc3fcbe3',
        columns: ['progressUpdateId'],
      }),
      this.createIndex({
        table: 'goals',
        index: 'goals_category_idx_f2600f8e',
        columns: ['category'],
      }),
      this.createIndex({
        table: 'goals',
        index: 'goals_deletedAt_idx_a39f721c',
        columns: ['deletedAt'],
      }),
      this.createIndex({
        table: 'goals',
        index: 'goals_groupId_idx_e2fb5578',
        columns: ['groupId'],
      }),
      this.createIndex({
        table: 'goals',
        index: 'goals_ownerId_idx_e2d0c1ef',
        columns: ['ownerId'],
      }),
      this.createIndex({
        table: 'goals',
        index: 'goals_ownerId_year_idx_9aba8f98',
        columns: ['ownerId', 'year'],
      }),
      this.createIndex({
        table: 'goals',
        index: 'goals_sourceGoalId_idx_20bfe6ca',
        columns: ['sourceGoalId'],
      }),
      this.createIndex({
        table: 'group_invitations',
        index: 'group_invitations_groupId_idx_e2fb5578',
        columns: ['groupId'],
      }),
      this.createIndex({
        table: 'group_invitations',
        index: 'group_invitations_inviteeId_idx_3a8b78f7',
        columns: ['inviteeId'],
      }),
      this.createIndex({
        table: 'group_invitations',
        index: 'group_invitations_inviterId_idx_c2d8c6d6',
        columns: ['inviterId'],
      }),
      this.createIndex({
        table: 'group_memberships',
        index: 'group_memberships_groupId_idx_e2fb5578',
        columns: ['groupId'],
      }),
      this.createIndex({
        table: 'group_memberships',
        index: 'group_memberships_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        table: 'introductory_messages',
        index: 'introductory_messages_recipientId_idx_c9527cf8',
        columns: ['recipientId'],
      }),
      this.createIndex({
        table: 'introductory_messages',
        index: 'introductory_messages_senderId_idx_4689c490',
        columns: ['senderId'],
      }),
      this.createIndex({
        table: 'milestones',
        index: 'milestones_goalId_idx_8733343e',
        columns: ['goalId'],
      }),
      this.createIndex({
        table: 'milestones',
        index: 'milestones_goalId_position_idx_dadd7f72',
        columns: ['goalId', 'position'],
      }),
      this.createIndex({
        table: 'notifications',
        index: 'notifications_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        table: 'notifications',
        index: 'notifications_userId_readAt_idx_8bd92969',
        columns: ['userId', 'readAt'],
      }),
      this.createIndex({
        table: 'password_reset_tokens',
        index: 'password_reset_tokens_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        table: 'progress_updates',
        index: 'progress_updates_goalId_createdAt_idx_5bc5b4c0',
        columns: ['goalId', 'createdAt'],
      }),
      this.createIndex({
        table: 'progress_updates',
        index: 'progress_updates_goalId_idx_8733343e',
        columns: ['goalId'],
      }),
      this.createIndex({
        table: 'progress_updates',
        index: 'progress_updates_submittedById_idx_89341c73',
        columns: ['submittedById'],
      }),
      this.createIndex({
        table: 'user_groups',
        index: 'user_groups_leaderId_idx_f25e7cb1',
        columns: ['leaderId'],
      }),
      this.addForeignKey({
        table: 'comments',
        name: 'comments_authorId_fkey',
        columns: ['authorId'],
        references: { table: 'users', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'comments',
        name: 'comments_progressUpdateId_fkey',
        columns: ['progressUpdateId'],
        references: { table: 'progress_updates', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'goals',
        name: 'goals_groupId_fkey',
        columns: ['groupId'],
        references: { table: 'user_groups', columns: ['id'] },
        onDelete: 'setNull',
      }),
      this.addForeignKey({
        table: 'goals',
        name: 'goals_ownerId_fkey',
        columns: ['ownerId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'goals',
        name: 'goals_sourceGoalId_fkey',
        columns: ['sourceGoalId'],
        references: { table: 'goals', columns: ['id'] },
        onDelete: 'setNull',
      }),
      this.addForeignKey({
        table: 'group_invitations',
        name: 'group_invitations_groupId_fkey',
        columns: ['groupId'],
        references: { table: 'user_groups', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'group_invitations',
        name: 'group_invitations_inviteeId_fkey',
        columns: ['inviteeId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'group_invitations',
        name: 'group_invitations_inviterId_fkey',
        columns: ['inviterId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'group_memberships',
        name: 'group_memberships_groupId_fkey',
        columns: ['groupId'],
        references: { table: 'user_groups', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'group_memberships',
        name: 'group_memberships_userId_fkey',
        columns: ['userId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'introductory_messages',
        name: 'introductory_messages_recipientId_fkey',
        columns: ['recipientId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'introductory_messages',
        name: 'introductory_messages_senderId_fkey',
        columns: ['senderId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'milestones',
        name: 'milestones_goalId_fkey',
        columns: ['goalId'],
        references: { table: 'goals', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'notifications',
        name: 'notifications_userId_fkey',
        columns: ['userId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'password_reset_tokens',
        name: 'password_reset_tokens_userId_fkey',
        columns: ['userId'],
        references: { table: 'users', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'progress_updates',
        name: 'progress_updates_goalId_fkey',
        columns: ['goalId'],
        references: { table: 'goals', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'progress_updates',
        name: 'progress_updates_submittedById_fkey',
        columns: ['submittedById'],
        references: { table: 'users', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'user_groups',
        name: 'user_groups_leaderId_fkey',
        columns: ['leaderId'],
        references: { table: 'users', columns: ['id'] },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
