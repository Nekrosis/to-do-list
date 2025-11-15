import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
// import { CreateToDoListDto } from './dto/create-to-do-list.dto';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class ToDoListService implements OnModuleInit {
  constructor(private readonly databaseService: DatabaseService) {}
  async onModuleInit() {
    console.log('ToDoListService Инициализируется');
    try {
      await this.databaseService
        .executeSchemaQuery(`CREATE TABLE IF NOT EXISTS todo(
        id SERIAL PRIMARY KEY,
        text text NOT NULL,
        completed BOOLEAN NOT NULL DEFAULT FALSE);`);
      console.log('Table "todo" is create!');
    } catch (e) {
      console.error('--- onModuleInit: ОШИБКА создания таблицы ---', e);
    }
  }

  async findAll(limit?: number) {
    let queryText = `SELECT id, text, completed FROM todo ORDER BY id ASC`;
    const params: any[] = [];
    if (limit) {
      queryText += ` LIMIT $1`;
      params.push(limit);
    }
    const res = await this.databaseService.executeQuery(queryText, params);
    return res.rows;
  }

  async create(text: string) {
    const queryText = `INSERT INTO todo (text) VALUES ($1) RETURNING id,text,completed`;
    const res = await this.databaseService.executeQuery(queryText, [text]);
    return res.rows[0];
  }

  async remove(id: number) {
    const queryText = `DELETE FROM todo WHERE id=$1 RETURNING *`;
    const res = await this.databaseService.executeQuery(queryText, [id]);
    return res.rows.length > 0;
  }

  async update(id: number, newText: string, completedStatus: boolean) {
    const queryText = `UPDATE todo SET text=$1, completed=$2 WHERE id=$3 RETURNING *`;
    const params = [newText, completedStatus, id];
    const res = await this.databaseService.executeQuery(queryText, params);
    return res.rows.length ? res.rows[0] : null;
  }

  async sortByTextAsc() {
    const queryText = `SELECT * FROM todo ORDER BY text ASC, id ASC`;
    const res = await this.databaseService.executeQuery(queryText);
    return res.rows;
  }

  async sortByTextDesc() {
    const queryText = `SELECT * FROM todo ORDER BY text DESC, id DESC`;
    const res = await this.databaseService.executeQuery(queryText);
    return res.rows;
  }

  async findByStatus(isCompleted: boolean) {
    const queryText = `SELECT * FROM todo WHERE completed= $1 ORDER BY id ASC`;
    const res = await this.databaseService.executeQuery(queryText, [
      isCompleted,
    ]);
    return res.rows;
  }

  async searchByText(searchTerm: string) {
    const searchPattern = `%${searchTerm}%`;
    const queryText = `SELECT * FROM todo WHERE text LIKE $1 ORDER BY id ASC`;
    const res = await this.databaseService.executeQuery(queryText, [
      searchPattern,
    ]);
    return res.rows;
  }
}
