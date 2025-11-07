import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { faker } from '@faker-js/faker';
import { Record } from '../records/entities/record.entity';

config();

async function seedTable() {
  const count = parseInt(process.argv[2] || '100', 10);

  if (isNaN(count) || count <= 0) {
    console.error(
      'Error: Please provide a valid positive number for the count',
    );
    process.exit(1);
  }

  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'records_db',
    entities: [Record],
    synchronize: false,
  });

  try {
    await dataSource.initialize();
    console.log('Database connection established');

    const recordsRepository = dataSource.getRepository(Record);

    // Truncate table for idempotency
    console.log('Truncating records table...');
    await recordsRepository.clear();

    // Generate records in batches for better performance
    const batchSize = 1000;
    const batches = Math.ceil(count / batchSize);
    let totalInserted = 0;

    console.log(`Generating ${count} records in ${batches} batch(es)...`);

    for (let i = 0; i < batches; i++) {
      const currentBatchSize = Math.min(batchSize, count - totalInserted);
      const records: Record[] = [];

      for (let j = 0; j < currentBatchSize; j++) {
        const record = new Record();
        record.title = faker.lorem.words({ min: 2, max: 5 });
        record.value = faker.number.int({ min: 0, max: 1000 });
        record.description = faker.lorem.paragraph();
        records.push(record);
      }

      await recordsRepository.save(records);
      totalInserted += currentBatchSize;
      console.log(`Inserted ${totalInserted}/${count} records...`);
    }

    console.log(`✅ Successfully seeded ${count} records`);
    await dataSource.destroy();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    await dataSource.destroy();
    process.exit(1);
  }
}

seedTable();
