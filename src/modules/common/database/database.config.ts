import { ConfigModule, ConfigService } from '@nestjs/config';
import {
    TypeOrmModuleAsyncOptions,
    TypeOrmModuleOptions,
} from '@nestjs/typeorm';

import { getSSLType } from 'utils/index';



export class TypeORMConfig {
    static getPostgreSQLConfig(configService: ConfigService): TypeOrmModuleOptions {
    
        return {
            type: 'postgres',
            host: process.env.POSTGRES_HOST,
            port: parseInt(process.env.POSTGRES_PORT!),
            username: process.env.POSTGRES_USER,
            password: process.env.POSTGRES_PASSWORD,
            database: process.env.POSTGRES_DATABASE,
            synchronize: true,
            autoLoadEntities: true,
            ssl: getSSLType(process.env.POSTGRES_SSL!),
        };
    }
}
export const PostgreSQLConfig: TypeOrmModuleAsyncOptions = {
    imports: [ConfigModule],
    useFactory: async (
        configService: ConfigService,
    ): Promise<TypeOrmModuleAsyncOptions> =>
        TypeORMConfig.getPostgreSQLConfig(configService),
    inject: [ConfigService],
};