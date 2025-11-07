import { Module, Global } from '@nestjs/common';
import { Pool } from 'pg';
import { DatabaseService } from './database.service';
import { PG_CONNECTION } from './constant';

// Токен для внедрения пула соединений
console.log('PG_CONNECTION value is:', PG_CONNECTION);
const databaseProviders = [
  {
    provide: PG_CONNECTION,
    useValue: new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'todolist',
      password: '1234',
      port: 5432,
    }),
  },
  DatabaseService,
];

@Global() // Делаем модуль глобальным, чтобы его можно было использовать в любом месте
@Module({
  providers: [...databaseProviders],
  exports: [...databaseProviders],
})
export class DatabaseModule {}
