import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo) private readonly repo: Repository<Todo>,
  ) {}

  findAll(): Promise<Todo[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Todo> {
    const t = await this.repo.findOneBy({ id });
    if (!t) throw new NotFoundException(`Todo with id ${id} not found`);
    return t;
  }

  create(dto: CreateTodoDto): Promise<Todo> {
    const todo = this.repo.create(dto);
    return this.repo.save(todo);
  }
  async update(id: number, dto: UpdateTodoDto): Promise<Todo> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }
  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
