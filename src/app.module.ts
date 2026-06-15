import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { TaskModule } from './tasks/task.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // Database type (mysql, postgres, sqlite, etc.)
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'your_db_name',
      autoLoadEntities: true, // Automatically loads entity files
      synchronize: true, // Don't use true in production (syncs schema)
    }),
    AuthModule,
    TaskModule,
  ],
})
export class AppModule {}
