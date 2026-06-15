import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { TaskModule } from './tasks/task.module';
import { UsersModule } from './users/users.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', 
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'task_manager_db',
      autoLoadEntities: true, 
      synchronize: true, 
    }),
    AuthModule,
    TaskModule,
    UsersModule,
  ],
})
export class AppModule {}
