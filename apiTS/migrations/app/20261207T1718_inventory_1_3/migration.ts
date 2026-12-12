#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/6a2f15be5378ba0f39c724d44b06961f251fdeac28ce38f06d56d717ee1e33b1/contract';
import startContract from '../../snapshots/6a2f15be5378ba0f39c724d44b06961f251fdeac28ce38f06d56d717ee1e33b1/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e419e3a7e38d8f1c4c445bff8a8e46f231783d77b387f28150d96311f6ed7e5c/contract';
import endContract from '../../snapshots/e419e3a7e38d8f1c4c445bff8a8e46f231783d77b387f28150d96311f6ed7e5c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'AlbertHeijnItems' }),
      this.dropTable({ schema: 'public', table: 'PantryItems' }),
      this.dropTable({ schema: 'public', table: 'PantryOverview' }),
      this.createTable({
        schema: 'public',
        table: 'ItemsInStockConglomerate',
        columns: [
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
          col('id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('itemTypeID', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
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
      }),
      this.createTable({
        schema: 'public',
        table: 'ItemsInStockIndividual',
        columns: [
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expirationDate', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('itemTypeID', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('purchaseDate', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'KnownProducts',
        columns: [
          col('aHId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shelfLifeDays', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
