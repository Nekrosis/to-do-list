import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ToDoListService } from './to-do-list.service';
import { CreateToDoListDto } from '../dto/create-to-do-list.dto';
import { UpdateToDoListDto } from '../dto/update-to-do-list.dto';

@Controller('todo-lists')
export class ToDoListController {
  constructor(private readonly toDoListService: ToDoListService) {}

  @Get()
  findAll() {
    return this.toDoListService.findAll();
  }

  @Post()
  create(@Body() createToDoListDto: CreateToDoListDto) {
    return this.toDoListService.create(createToDoListDto.text);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    const isDeleted = await this.toDoListService.delete(id);
    if (!isDeleted) {
      throw new NotFoundException(`Task with ${id} not found `);
    }
    return { message: 'Delete is completed!' };
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateToDOListDto: UpdateToDoListDto,
  ) {
    const isUpdate = await this.toDoListService.update(
      id,
      updateToDOListDto.text,
      updateToDOListDto.completed,
    );
    if (!isUpdate) {
      throw new NotFoundException(`Task with ${id} not found `);
    }
    return { message: 'Update! ', isUpdate: isUpdate };
  }

  @Get('/asc')
  sortAsc() {
    return this.toDoListService.sortAsc();
  }

  @Get('/desc')
  sortDesc() {
    return this.toDoListService.sortDesc();
  }
}
