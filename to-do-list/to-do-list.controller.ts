import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ToDoListService } from './to-do-list.service';
import { CreateToDoListDto } from './dto/create-to-do-list.dto';
import { UpdateToDoListDto } from './dto/update-to-do-list.dto';

@Controller('to-do-list')
export class ToDoListController {
  constructor(private readonly toDoListService: ToDoListService) {}

  @Get('all')
  findAll() {
    return this.toDoListService.findAll();
  }

  @Post()
  create(@Body() createToDoListDto: CreateToDoListDto) {
    return this.toDoListService.create(createToDoListDto.text);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.toDoListService.delete(id);
  }
  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateToDOListDto: UpdateToDoListDto,
  ) {
    return this.toDoListService.update(id, updateToDOListDto.text);
  }
}
