import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';
import { PostgreSQLConfig } from './modules/common/database/database.config';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/Users/user.module';
import { TodoModule } from './Todo/todo.module';
import { AuthModule } from './Auth/auth.module';


@Module({
  imports: [
    TypeOrmModule.forRootAsync(PostgreSQLConfig),
    ConfigModule.forRoot({isGlobal : true}),
    UserModule,
    TodoModule,
    AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
