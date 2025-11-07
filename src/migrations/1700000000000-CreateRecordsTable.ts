import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateRecordsTable1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'records',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'title',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'value',
            type: 'numeric',
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    // Create indexes for sorting
    await queryRunner.createIndex(
      'records',
      new TableIndex({
        name: 'IDX_records_created_at',
        columnNames: ['created_at'],
      }),
    );

    await queryRunner.createIndex(
      'records',
      new TableIndex({
        name: 'IDX_records_value',
        columnNames: ['value'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('records');
  }
}
