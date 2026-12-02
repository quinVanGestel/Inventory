#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/210479b33bb16f5f5dae22c7231c05995b1b55737e7614c43d2199442beae4c7/contract';
import startContract from '../../snapshots/210479b33bb16f5f5dae22c7231c05995b1b55737e7614c43d2199442beae4c7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/27eb9bcd81974d34eb667731d9c24f6c4ef138ad965bfba8c398c641b5bdf6eb/contract';
import endContract from '../../snapshots/27eb9bcd81974d34eb667731d9c24f6c4ef138ad965bfba8c398c641b5bdf6eb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Post' }),
      this.dropTable({ schema: 'public', table: 'User' }),
      this.createTable({
        schema: 'public',
        table: 'AlbertHeijnItems',
        columns: [
          col('ahId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shelfLifeDays', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PantryItems',
        columns: [
          col('ahId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('recordDate', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
