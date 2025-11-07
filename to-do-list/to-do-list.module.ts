import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ToDoListController } from './to-do-list.controller';
import { ToDoListService } from './to-do-list.service';

@Module({
  imports: [DatabaseModule, ToDoListModule],
  controllers: [ToDoListController],
  providers: [ToDoListService],
})
export class ToDoListModule {
  constructor(private readonly toDoListService: ToDoListService) {
    toDoListService.onModuleInit();
  }
}
