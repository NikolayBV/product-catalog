import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/entities/product.entity';
import {ProductsModule} from "./products/product.module";
import { ConfigModule } from '@nestjs/config';
import {AppController} from "./app.controller";
import {AppService} from "./app.service";

@Module({
    controllers: [AppController],
    providers: [AppService],
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: process.env.DB_HOST,
            port: +process.env.DB_PORT!,
            username: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE,
            entities: [Product],
            synchronize: false,
            logging: true,
        }),
        ProductsModule,
    ],
})
export class AppModule {}