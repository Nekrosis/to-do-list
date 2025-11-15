import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Optional,
  Param,
  ParseBoolPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ToDoListService } from './to-do-list.service';
import { CreateToDoListDto } from '../dto/create-to-do-list.dto';
import { UpdateToDoListDto } from '../dto/update-to-do-list.dto';

@Controller('todo-lists')
export class ToDoListController {
  constructor(private readonly toDoListService: ToDoListService) {}

  @Get()
  async findAll(@Query('limit') @Optional() limit?: string) {
    let limitNumber: number | undefined;
    if (limit !== undefined) {
      limitNumber = parseInt(limit, 10);
      if (isNaN(limitNumber) || limitNumber <= 0) {
        throw new BadRequestException('Parametr "limit" must be positive');
      }
    }
    return this.toDoListService.findAll(limitNumber);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createToDoListDto: CreateToDoListDto) {
    return this.toDoListService.create(createToDoListDto.text);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: number) {
    const isDeleted = await this.toDoListService.remove(id);
    if (!isDeleted) {
      throw new NotFoundException(`Task with ${id} not found`);
    }
    return { message: 'Delete is completed!' };
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: number,
    @Body() updateToDoListDto: UpdateToDoListDto,
  ) {
    const isUpdate = await this.toDoListService.update(
      id,
      updateToDoListDto.text,
      updateToDoListDto.completed,
    );
    if (!isUpdate) {
      throw new NotFoundException(`Task with ${id} not found`);
    }
    return { message: 'Update success! ', data: isUpdate };
  }

  @Get('/asc')
  sortAsc() {
    return this.toDoListService.sortByTextAsc();
  }

  @Get('/desc')
  sortDesc() {
    return this.toDoListService.sortByTextDesc();
  }

  @Get('status')
  getByStatus(@Query('isCompleted', ParseBoolPipe) completedStatus: boolean) {
    return this.toDoListService.findByStatus(completedStatus);
  }

  @Get('search')
  search(@Query('term') term: string) {
    if (!term || term.trim().length === 0) {
      throw new BadRequestException('Параметр поиска "term" обязателен.');
    }
    return this.toDoListService.searchByText(term);
  }
}
