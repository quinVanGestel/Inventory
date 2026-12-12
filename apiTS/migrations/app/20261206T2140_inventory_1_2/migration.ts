#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/27eb9bcd81974d34eb667731d9c24f6c4ef138ad965bfba8c398c641b5bdf6eb/contract';
import startContract from '../../snapshots/27eb9bcd81974d34eb667731d9c24f6c4ef138ad965bfba8c398c641b5bdf6eb/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/6a2f15be5378ba0f39c724d44b06961f251fdeac28ce38f06d56d717ee1e33b1/contract';
import endContract from '../../snapshots/6a2f15be5378ba0f39c724d44b06961f251fdeac28ce38f06d56d717ee1e33b1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'PantryOverview',
        columns: [
          col('ahId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('amount', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expirationDateHighest', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('expirationDateLowest', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('purchaseDateHighest', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('purchaseDateLowest', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
