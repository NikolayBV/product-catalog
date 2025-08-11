import { DataSource } from 'typeorm';
import { Product } from './products/entities/product.entity';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT!,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [Product],
    migrations: ['src/migrations/*.ts'],
});