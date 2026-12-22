#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/82616404f6def891834242c2f85662b0ab901b163275892a9fcd4501b6e97619/contract';
import endContract from '../../snapshots/82616404f6def891834242c2f85662b0ab901b163275892a9fcd4501b6e97619/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-mariadb/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'Goal',
        columns: [
          col('completed', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('description', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
