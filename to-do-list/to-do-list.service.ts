import { Injectable, OnModuleDestroy } from '@nestjs/common';
// import { CreateToDoListDto } from './dto/create-to-do-list.dto';
import { DatabaseService } from './database/database.service';

@Injectable()
export class ToDoListService implements OnModuleDestroy {
  constructor(private readonly databaseService: DatabaseService) {}
  async onModuleInit() {
    console.log('ToDoListService Инициализируется');
    try {
      await this.databaseService
        .executeSchemaQuery(`CREATE TABLE IF NOT EXISTS todolist(
        id SERIAL PRIMARY KEY,
        text text NOT NULL);`);
      console.log('Table "todolist" is create!');
    } catch (e) {
      console.error('--- onModuleInit: ОШИБКА создания таблицы ---', e);
    }
  }

  onModuleDestroy() {
    throw new Error('Method not implemented.');
  }

  async findAll() {
    const queryText = `SELECT id, text FROM todolist`;
    const res = this.databaseService.executeQuery(queryText);
    return (await res).rows;
  }

  async create(text: string) {
    const queryText = `INSERT INTO todolist (text) VALUES ($1) RETURNING id,text`;
    const res = this.databaseService.executeQuery(queryText, [text]);
    return (await res).rows;
  }

  async delete(id: number) {
    const queryText = `DELETE FROM todolist WHERE id=$1 RETURNING id`;
    const res = this.databaseService.executeQuery(queryText, [id]);
    return (await res).rows;
  }

  async update(id: number, newText: string) {
    const queryText = `UPDATE todolist SET text=$1 WHERE id=$2`;
    const params = [newText, id];
    const res = this.databaseService.executeQuery(queryText, params);
    return (await res).rows.length ? (await res).rows[0] : null;
  }
}
