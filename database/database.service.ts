import { Injectable, Inject } from '@nestjs/common';
import { Pool, QueryResult } from 'pg';
import { PG_CONNECTION } from './constant';
console.log('PG_CONNECTION value is:', PG_CONNECTION);

@Injectable()
export class DatabaseService {
  constructor(@Inject(PG_CONNECTION) private readonly pool: Pool) {}

  // Метод для выполнения сырых SQL запросов (CRUD операции)
  async executeQuery(
    queryText: string,
    params: any[] = [],
  ): Promise<QueryResult> {
    return this.pool.query(queryText, params);
  }

  // Новый метод для выполнения запросов создания схемы (DDL)
  async executeSchemaQuery(queryText: string): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query(queryText);
      console.log(`Schema query executed successfully.`);
    } catch (error) {
      console.error('Error executing schema query:', error);
      throw error;
    } finally {
      client.release(); // Важно вернуть клиента обратно в пул
    }
  }
}
